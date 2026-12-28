<script setup>
import { site } from '@/config/site';

</script>

<template>
  <div class="footer">
    © 2018-2024 <a :href="site.home">Bing16.</a> All rights reserved.
  </div>
</template>

<style scoped>
.footer {
  width: 100%;
  padding: 32px var(--content-gutter) 20px;
  text-align: right;
  z-index: 99;
  font-size: 13px;
  color: var(--el-text-color-secondary, #999);

  &:hover {
    opacity: 0.7;
  }

  & a {
    color: inherit;
    &:hover {
      color: var(--color-primary);
    }
  }
}
</style>