<script setup>
import { site, gitalkOptions, imageUrl } from '@/config/site';
import { onMounted, onUnmounted, ref, computed, watch, nextTick } from 'vue';
import { DATA } from './sslx.js';
import { isMobile } from "@/utils/MobileUtils";
import { Search, CircleClose } from '@element-plus/icons-vue';
import 'gitalk/dist/gitalk.css';
import Gitalk from 'gitalk';
import { usePublisher } from '@/composables/usePublisher';

const data = DATA;

// 搜索相关（放在前面，后面依赖它）
const searchFiltered = ref(data);  // 纯关键词过滤结果
const filteredData = ref(data);    // 关键词 + 年份过滤结果
const currPage = ref(filteredData.value.length);
const currData = ref(filteredData.value[currPage.value - 1]);
const keyword = ref('');
const mobile = isMobile();

// 防抖 timer
let debounceTimer = null;
const handleInput = (val) => {
  keyword.value = val;
  if (debounceTimer) clearTimeout(debounceTimer);
  debounceTimer = setTimeout(() => filter(keyword.value), 300);
};

// 年份 tab 相关
const selectedYear = ref('全部');

const yearTabs = computed(() => {
  const years = [...new Set(searchFiltered.value.map(item => item.year))].sort((a, b) => b - a);
  return ['全部', ...years];
});

// 如果选中的年份不在当前搜索结果里，自动切回全部
watch(searchFiltered, (newVal) => {
  const availableYears = new Set(newVal.map(item => item.year));
  if (!availableYears.has(selectedYear.value) && selectedYear.value !== '全部') {
    selectedYear.value = '全部';
    applyFilters();
  }
});

const selectYear = (year) => {
  selectedYear.value = year;
  applyFilters();
};

onUnmounted(() => {
  if (timerId) clearInterval(timerId);
  if (debounceTimer) clearTimeout(debounceTimer);
});

const applyFilters = () => {
  // 先按关键词过滤
  // 再按年份叠加过滤
  if (selectedYear.value === '全部') {
    filteredData.value = searchFiltered.value;
  } else {
    filteredData.value = searchFiltered.value.filter(item => item.year === selectedYear.value);
  }
  currentChange(filteredData.value.length);
};

const currentChange = (curr) => {
  currPage.value = curr;
  if (filteredData.value.length === 0) {
    currData.value = { year: '', subTitle: '' };
  } else {
    currData.value = filteredData.value[curr - 1];
  }
};

const filter = (key) => {
  // key 就是 keyword.value，但 handleInput 已经赋值过了
  // 这里只做过滤逻辑，keyword 已在 handleInput 中更新
  if (key.length > 0) {
    const filtered = [];
    for (const item of data) {
      if (item.subTitle.toUpperCase().includes(key.toUpperCase())
          || item.year.toUpperCase().includes(key.toUpperCase())) {
        filtered.push(item);
      } else {
        const lists = item.lists.filter(
          subItem => subItem.content.toUpperCase().includes(key.toUpperCase())
                  || subItem.time.toUpperCase().includes(key.toUpperCase())
        );
        if (lists.length !== 0) {
          filtered.push({ year: item.year, subTitle: item.subTitle, lists });
        }
      }
    }
    searchFiltered.value = filtered;
  } else {
    searchFiltered.value = data;
  }
  applyFilters();
};

// Gitalk
const gitUser = ref('');
let timerId = null;

onMounted(() => {
  loadGitalk();
  nextTick(() => {
    timerId = setInterval(() => {
      const doms = document.getElementsByClassName('gt-user-name');
      for (const dom of doms) {
        gitUser.value = dom.innerText;
      }
    }, 500);
  });
});

onUnmounted(() => {
  if (timerId) clearInterval(timerId);
});

const { textarea, sending, pending, retry, submit, discard } = usePublisher();

const loadGitalk = () => {
  const gitalk = new Gitalk({
    ...gitalkOptions,
    clientSecret: '00c5f2aa482dab0cad6074e4d96ccae5def604a5',
    id: `sslx`,
  });
  gitalk.render('gitalk-container');
};
</script>

<template>
  <div class="content">
    <!-- 搜索 + 年份 tab -->
    <div class="top-bar">
      <el-input
        v-model="keyword"
        class="search-input"
        placeholder="搜索"
        @input="handleInput"
        @change="filter"
      >
        <template #suffix>
          <div class="suffix-icons">
            <el-icon v-if="keyword" class="clear-icon" @click="keyword = ''; filter('')"><CircleClose /></el-icon>
            <el-icon class="search-icon" @click="filter(keyword)"><Search /></el-icon>
          </div>
        </template>
      </el-input>
      <div class="year-tabs-row">
        <div class="year-tabs">
          <button
            v-for="year in yearTabs"
            :key="year"
            class="year-tab"
            :class="{ active: selectedYear === year }"
            @click="selectYear(year)"
          >
            {{ year }}
          </button>
        </div>
        <a href="sslx/History.html" target="_blank" rel="noopener noreferrer" class="more-link">往期</a>
      </div>
      <div class="page-selector">
        <el-pagination
          :small="!!mobile"
          :page-size="1"
          :pager-count="mobile ? 5 : 11"
          :current-page="currPage"
          layout="prev, pager, next"
          :total="filteredData.length"
          @currentChange="currentChange"
        />
      </div>
    </div>

    <!-- 内容区 -->
    <div class="card-box">
      <h1 class="title">{{ currData.year }}</h1>
      <h2 class="title">{{ currData.subTitle }}</h2>
      <el-card
        class="box-card"
        shadow="hover"
        v-for="(item, position) in currData.lists"
        :key="item.time + '-' + position"
      >
        <div>
          <el-image
            v-if="item.pic"
            loading="lazy"
            decoding="async"
            :src="imageUrl(item.pic)"
            :title="item.title"
            style="width: min(300px, 100%); border-radius: var(--radius-card)"
            fit="contain"
          />
        </div>
        <div v-html="item.content"></div>
        <div class="time-box">
          <div>{{ item.time }}</div>
        </div>
      </el-card>
    </div>

    <!-- 分页 -->
    <div class="pagination-box">
      <el-pagination
        :small="!!mobile"
        class="pagination-bottom"
        :page-size="1"
        :pager-count="mobile ? 5 : 11"
        :current-page="currPage"
        layout="prev, pager, next"
        :total="filteredData.length"
        @currentChange="currentChange"
      />
    </div>

    <!-- 站长工具 -->
    <div v-if="gitUser === site.owner">
      <el-divider />
      <h3>站长工具：添加内容</h3>
      <div style="padding: 10px 0;">
        <el-input
          type="textarea"
          :rows="2"
          placeholder="请输入需要添加的内容"
          v-model="textarea"
          :disabled="sending"
        />
      </div>
      <div style="padding-bottom: 10px; width: 100%; text-align: right;">
        <el-button type="primary" :loading="sending" :disabled="!textarea.trim()" @click="submit">
          {{ retry ? '重试发布' : '提交' }}
        </el-button>
        <p v-if="pending.length">未确认的草稿仅保存在此浏览器。修改后提交将作为新内容发布。</p>
        <div v-for="draft in pending" :key="draft.requestId">
          <el-button link :disabled="sending" @click="textarea = draft.data">
            {{ new Date(draft.created).toLocaleString() }} · {{ draft.data.slice(0, 20) }}
          </el-button>
          <el-popconfirm title="仅移除本机草稿，已发布的内容不受影响。确定移除？" @confirm="discard(draft)">
            <template #reference><el-button link type="danger" :disabled="sending">移除</el-button></template>
          </el-popconfirm>
        </div>
      </div>
    </div>

    <el-divider />
    <div id="gitalk-container"></div>
  </div>
</template>

<style scoped>
.content {
  padding: 104px var(--content-gutter);
}

.top-bar {
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-bottom: 30px;
}

.search-input {
  width: 200px;
}

.year-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.year-tabs-row {
  display: flex;
  align-items: center;
  gap: 12px;
}

.year-tab {
  cursor: pointer;
  padding: 0 12px;
  min-height: var(--control-height);
  border-radius: var(--radius-control);
  background: var(--soft);
  font-size: 14px;
  color: var(--muted);
  transition: background var(--motion), color var(--motion);
  border: none;
}
.year-tab:hover { background: var(--tint); color: var(--accent); }
.year-tab.active { background: var(--action); color: white; }
.title {
  margin-top: 20px;
  margin-bottom: 20px;
}

.card-box {
  width: 100%;
  margin-bottom: 60px;
}

.box-card {
  margin: 16px 0;
  line-height: 1.9;
  overflow-wrap: anywhere;
}

.time-box {
  font-size: 13px;
  color: var(--muted);
  width: 100%;
  text-align: right;
  margin-top: 10px;
}

.pagination-box {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 12px;
  min-height: 60px;
}

.page-selector {
  display: flex;
  justify-content: flex-end;
}

.more-link {
  flex: none;
  color: var(--accent);
  font-size: 14px;
  text-decoration: none;
}

.more-link:hover {
  opacity: 0.75;
}

.el-card {
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: var(--radius-card);
  box-shadow: var(--shadow-card);
}

.suffix-icons {
  display: flex;
  align-items: center;
  gap: 4px;
}

.search-icon {
  cursor: pointer;
  color: var(--muted);
}

.clear-icon {
  cursor: pointer;
  color: var(--muted);
}

.clear-icon:hover {
  color: var(--accent);
}

:deep(.el-input__wrapper) {
  min-height: var(--control-height);
}
@media (max-width: 640px) {
  .page-selector, .pagination-box {
    justify-content: flex-start;
    overflow-x: auto;
  }
  :deep(.el-pagination) {
    --el-pagination-button-width: 28px;
    --el-pagination-button-height: var(--control-height);
    --el-pagination-button-bg-color: transparent;
  }
  :deep(.el-pagination button), :deep(.el-pager li) {
    min-height: var(--control-height);
    min-width: 24px;
    padding: 0 4px;
  }
  :deep(.el-card__body) { padding: 16px; }
}
</style>