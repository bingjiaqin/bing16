<script lang="ts" setup>
import { useStudio } from '@/studio/studio'
const { admin, start, busy } = useStudio()
import { splitArticle } from '@/utils/frontMatter.mjs';
import { gitalkOptions } from '@/config/site';
import { ref, onMounted, nextTick, onUnmounted } from 'vue';
import { useRoute } from 'vue-router';
import TopBar from "@/components/topbar/TopBar.vue";
import { CaretTop } from "@element-plus/icons-vue";
import FooterBar from "@/components/footer/FooterBar.vue";
import { isMobile } from '@/utils/MobileUtils';
import 'gitalk/dist/gitalk.css';
import Gitalk from 'gitalk';

const markdown = ref('');
const root = ref('notFound');
const mobile = isMobile()

 const previewRef = ref();

 const handleAnchorClick = (anchor:any) => {
  const { lineIndex } = anchor;
  const heading = previewRef.value.$el.querySelector(`[data-v-md-line="${lineIndex}"]`);
  if (heading) {
    const layout = document.querySelector('.common-layout');
    if (layout) {
      layout.scrollTo({
        top: heading.offsetTop - 5,
        behavior: 'smooth'
      });
    }
  }
};


const titles = ref();

const updateTitiles = () => {
  nextTick(() => {
    const anchors = previewRef.value.$el.querySelectorAll('h2,h3,h4,h5');
    titles.value = Array.from(anchors).filter((title:any) => !!title.innerText.trim());
    if (!titles.value.length) {
      titles.value = [];
      return;
    }
    const hTags = Array.from(new Set(titles.value.map((title) => title.tagName))).sort();

    titles.value = titles.value.map((el:any) => ({
      title: `· ${el.innerText}`,
      lineIndex: el.getAttribute('data-v-md-line') || el.getAttribute('data-line'),
      indent: hTags.indexOf(el.tagName),
    }));
  });
}

onMounted(() => {
   updateTitiles();
   document.addEventListener('click', closeDir);
   document.addEventListener('mousemove', onDocMouseMove);
   const layout = document.querySelector('.common-layout') as HTMLElement;
   if (layout) layout.addEventListener('scroll', scrollListener);
 });

 onUnmounted(() => {
   document.removeEventListener('click', closeDir);
   document.removeEventListener('mousemove', onDocMouseMove);
   const layout = document.querySelector('.common-layout') as HTMLElement;
   if (layout) layout.removeEventListener('scroll', scrollListener);
 });

 // 动态导入txt文件内容
 async function loadTxtFile() {
    const { path, query, params } = useRoute();
    const filePath = `${path}.md`;
    try {
        const response = await fetch(filePath);
        if (!response.ok) throw new Error('Failed to load the file');
        markdown.value = splitArticle(await response.text()).body;
        const rootStart = path.indexOf('/', 1);
        root.value = path.substring(rootStart, path.indexOf('/', rootStart + 1));
        await nextTick();
        updateTitiles();
        const gitalk = new Gitalk({
          ...gitalkOptions,
          clientSecret: '00c5f2aa482dab0cad6074e4d96ccae5def604a5',
          id: filePath,      // Ensure uniqueness and length less than 50
        });
        gitalk.render('gitalk-container');
    } catch (error) {
        console.log(`Error loading the text file: ${error}`);
        markdown.value = '## 404 Not Found';
        root.value = 'notFound';
    }
 }

loadTxtFile();

 let dirTimer: ReturnType<typeof setTimeout> | null = null;

 // 动态计算hover梯形多边形顶点(viewport坐标)
 const getHoverZonePolygon = (): number[][] => {
   const btn = document.querySelector('.directory') as HTMLElement;
   const box = document.querySelector('.directory-box') as HTMLElement;
   if (!btn || !box) return [];

   const btnRect = btn.getBoundingClientRect();
   const boxRect = box.getBoundingClientRect();

   // 梯形: 按钮顶边 -> 卡片顶边(两腰向内收)
   // 左腰: 按钮左上 -> 卡片左上
   // 右腰: 按钮右上 -> 卡片右上
   const polygon = [
     [boxRect.left, boxRect.top],           // 卡左上
     [boxRect.right, boxRect.top],          // 卡右上
     [btnRect.right, btnRect.top],          // 按钮右上(顶边中点偏右)
     [btnRect.left + btnRect.width * 0.3, btnRect.top],  // 按钮顶边向内一点
     [btnRect.left + btnRect.width * 0.3, btnRect.bottom], // 按钮左上向内
     [btnRect.left, btnRect.bottom],         // 按钮左下
     [boxRect.left, boxRect.bottom],        // 卡左下
   ];
   return polygon;
 };

 const isInHoverZone = (e: MouseEvent) => {
   if (!showDir.value) return false;
   const polygon = getHoverZonePolygon();
   if (!polygon.length) return false;
   return isPointInPolygon(e.clientX, e.clientY, polygon);
 };

 const isPointInPolygon = (x: number, y: number, polygon: number[][]): boolean => {
   let inside = false;
   for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
     const xi = polygon[i][0], yi = polygon[i][1];
     const xj = polygon[j][0], yj = polygon[j][1];
     const intersect = ((yi > y) !== (yj > y)) &&
       (x < (xj - xi) * (y - yi) / (yj - yi) + xi);
     if (intersect) inside = !inside;
   }
   return inside;
 };

 const onDocMouseMove = (e: MouseEvent) => {
   if (!showDir.value) return;
   if (isInHoverZone(e)) {
     if (dirTimer) { clearTimeout(dirTimer); dirTimer = null; }
   } else {
     if (!dirTimer) dirTimer = setTimeout(() => { showDir.value = false; }, 150);
   }
 };

 const closeDir = (e: MouseEvent) => {
   const btn = document.querySelector('.directory');
   const box = document.querySelector('.directory-box');
   if (btn && btn.contains(e.target as Node)) return;
   if (box && box.contains(e.target as Node)) return;
   showDir.value = false;
 };

 const scrollToTop = () => {
   const layout = document.querySelector('.common-layout');
   if (layout) layout.scrollTo({ top: 0, behavior: 'smooth' });
 };

 const showDir = ref(false);
 const showBacktop = ref(false);

 const scrollListener = () => {
   const layout = document.querySelector('.common-layout') as HTMLElement;
   if (layout) showBacktop.value = layout.scrollTop > 200;
 };
</script>

<template>

  <div class="common-layout">
      <el-header>
        <top-bar :backTo="root">
        </top-bar>
      </el-header>
      <el-main class="mainPage">
        <div class="article">
          <div class="float-btns">
            <button class="directory" v-if="titles?.length" aria-label="文章目录" :aria-expanded="showDir"
              @click="showDir=!showDir"
              :style="{ 'background-color': showDir ? 'var(--tint)' : ''}">
              <el-icon style="color: var(--el-color-primary);"><Memo /></el-icon>
            </button>
            <button class="backtop-btn" aria-label="回到顶部"
              v-show="showBacktop"
              @click="scrollToTop">
              <el-icon style="color: var(--el-color-primary);"><CaretTop /></el-icon>
            </button>
          </div>
          <div class="directory-box"
            :class="{ 'is-visible': showDir }"
            :style="{ right: mobile ? '10px' : '40px',  bottom: mobile ? '96px' : '156px'}">
            <div
              v-for="anchor in titles"
              class="directory-item"
              :style="{ padding: '6px 16px 6px ' + (anchor.indent * 14 + 16) + 'px', fontSize: '14px' }"
              @click="handleAnchorClick(anchor)"
              >
              <a style="cursor: pointer">{{ anchor.title }}</a>
            </div>
          </div>
          <!-- <el-popover
              placement="top"
              :width="250"
              style="right: 200px"
              trigger="click"
            >
              <template #reference>
                <div class="directory"
                 :style="{ right: mobile ? '10px' : '40px',  bottom: mobile ? '40px' : '100px'}">
                  <el-icon style="color: var(--el-color-primary);"><Memo /></el-icon>
                </div>
              </template>
              <div
                v-for="anchor in titles"
                :style="{ paddingLeft: `${anchor.indent * 14}px`, fontSize: '14px' }"
                @click="handleAnchorClick(anchor)"
                >
                <a style="cursor: pointer">{{ anchor.title }}</a>
              </div>
            </el-popover> -->
          <el-button class="article-edit" v-if="admin && /^\/article\/(wyzx|fgly)\//.test($route.path)" :loading="busy" @click="start(null,$route.path.slice(9))">编辑文章</el-button>
          <v-md-editor :model-value="markdown" mode="preview" ref="previewRef"></v-md-editor>
          <el-divider />
          <div id="gitalk-container"></div>
        </div>
      </el-main>
      <el-footer>
        <footer-bar></footer-bar>
      </el-footer>
  </div>
</template>

<style scoped>
.el-main {
  overflow: visible;
}

.common-layout {
  position:absolute;
  overflow-y: auto;
  top: 0;
  left: 0;
  bottom: 0;
  right: 0;

  display: flex;
  flex-direction: column;
}

.el-main {
  overflow: visible;
  flex: 1;
}

.article {
    max-width: 850px;
    margin: auto;
    padding: 0;
    
    --article-inset: 2.5rem;
    @media (max-width: 959px) { --article-inset: 2rem; }
    @media (max-width: 767px) { --article-inset: var(--content-gutter); }

    .article-edit {
      margin-inline-start: var(--article-inset);
      margin-top: 12px;
    }

    :deep(.vuepress-markdown-body) {
      padding-inline: var(--article-inset);
      background-color: var(--color-background);
      color: var(--color-text);
    }

    #gitalk-container { margin-inline: var(--article-inset); }

    .float-btns {
      position: fixed;
      right: 40px;
      bottom: 100px;
      display: flex;
      flex-direction: row-reverse;
      align-items: center;
      gap: 12px;
      z-index: 998;
    }

    .backtop-btn,
    .directory {
      width: 36px;
      height: 36px;
      background: var(--surface);
      border: 1px solid var(--color-border);
      border-radius: 50%;
      display: flex;
      justify-content: center;
      align-items: center;
      cursor: pointer;
      transition: all 250ms cubic-bezier(0.34, 1.56, 0.64, 1);
      color: var(--color-text);
      position: relative;
    }

    .backtop-btn:hover,
    .directory:hover {
      border-color: var(--color-primary);
      color: var(--color-primary);
      transform: scale(1.12);
      box-shadow: 0 0 16px rgba(234, 88, 87, 0.3);
    }

    .backtop-btn:active,
    .directory:active {
      transform: scale(0.95);
      transition-duration: 80ms;
    }

    @media (max-width: 768px) {
      .float-btns {
        right: 20px;
        bottom: 40px;
        flex-direction: column-reverse;
        gap: 10px;
      }
    }



    .directory-box {
      position: fixed;
      z-index: 998;
      background: var(--surface);
      backdrop-filter: blur(20px);
      -webkit-backdrop-filter: blur(20px);
      padding: 12px 0;
      border-radius: 16px;
      width: min(300px, calc(100vw - 20px));
      max-height: 60vh;
      overflow: auto;
      box-shadow: var(--shadow-panel);
      border: 1px solid var(--line);
      opacity: 0;
      transform: translateY(8px) scale(0.97);
      transform-origin: bottom right;
      pointer-events: none;
      transition: opacity 280ms cubic-bezier(0.4, 0, 0.2, 1),
                  transform 280ms cubic-bezier(0.34, 1.2, 0.64, 1),
                  backdrop-filter 280ms ease,
                  box-shadow 280ms ease;
    }

    .directory-box.is-visible {
      opacity: 1;
      transform: translateY(0) scale(1);
      pointer-events: auto;
    }

    .directory-item {
      cursor: pointer;
      transition: background 200ms ease, transform 150ms ease;
      transform: translateX(0);
    }

    .directory-item a {
      color: var(--color-text);
      display: block;
      transition: color 150ms ease;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .directory-item:hover {
      background: var(--tint);
      transform: translateX(2px);
    }

    .directory-item:hover a {
      color: var(--accent);
    }
  }
</style>
