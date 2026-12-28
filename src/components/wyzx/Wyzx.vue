<script setup>
import { useStudio } from '@/studio/studio'
const { admin, start, busy, editing } = useStudio()
import { imageUrl, fallbackUrl } from '@/config/site';
import { useMasonry } from '@/composables/useMasonry';
import articles from 'virtual:articles';

const getColumnCount = (w) => {
  if (w > 1400) return 5;
  if (w > 1100) return 4;
  if (w > 768) return 3;
  if (w > 480) return 2;
  return 1;
};

const { columns } = useMasonry(() => articles.wyzx, getColumnCount);
</script>

<template>
  <nav v-if="admin" class="author">
    <button :disabled="busy" @click="start('wyzx')">＋ 写文章</button>
    <router-link to="/drafts">草稿箱</router-link>
  </nav>
  <div class="masonry">
    <div
        v-for="(col, colIndex) in columns"
        :key="colIndex"
        class="masonry-col"
    >
      <div
          v-for="(item, index) in col"
          :key="colIndex + '-' + index"
          class="card"
      >
        <el-image v-if="item.pic" :src="imageUrl(item.pic)" :alt="item.title"
                  :loading="index === 0 ? 'eager' : 'lazy'" decoding="async">
          <template #error>
            <el-image :src="fallbackUrl(item.pic)" :alt="item.title" loading="lazy" decoding="async">
            </el-image>
          </template>
        </el-image>
        <div class="card-body">
          <h3 class="card-title">{{ item.title }}</h3>
          <p v-if="item.intro" class="summary">{{ item.intro }}</p>
          <time v-if="item.date" :datetime="item.date">{{ item.date }}</time>
          <div class="card-actions" v-if="item.type==='md'">
            <router-link :to="{ path: `/article/${item.href}` }" target="_blank">查看</router-link>
            <button v-if="admin" class="edit-article" :disabled="busy"
                    :aria-busy="editing === item.href" @click="start(null, item.href)">
              {{ editing === item.href ? '打开中' : '编辑' }}
            </button>
          </div>
          <div v-else class="card-actions">
            <a :href="item.href" target="_blank" rel="noopener noreferrer">查看</a>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
@import '../../styles/_masonry.scss';
</style>