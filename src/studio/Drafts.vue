<script setup>
import { Delete, Document } from '@element-plus/icons-vue'
import { ref, onMounted } from 'vue'
import { api, names, useStudio, explain } from './studio'
import { cache } from './cache'
const { start, busy } = useStudio(false)
const rows = ref(null), error = ref(''), filter = ref('')
const selected = ref(null), deleting = ref(false)
async function load() {
  error.value = ''
  try { rows.value = (await api.get('drafts')).data }
  catch (e) { error.value = explain(e) }
}
onMounted(load)
async function remove() {
  const d = selected.value
  if (!d || deleting.value) return
  deleting.value = true
  try {
    await api.delete('drafts/' + d.id, { params: { version: d.version } })
    rows.value = rows.value.filter(row => row.id !== d.id)
    await cache('delete', d.id).catch(() => {})
  } catch (e) {
    error.value = explain(e)
  } finally {
    deleting.value = false
    selected.value = null
  }
}
</script>
<template>
  <main class="paper"><section>
    <header>
      <router-link class="brand" to="/"><img src="../assets/logo.png" alt="">Bing16</router-link>
      <router-link to="/wyzx">乌有之乡</router-link>
      <router-link to="/fgly">浮光掠影</router-link>
    </header>
    <h1>草稿箱 <small v-if="rows">{{ rows.length }} 篇</small></h1>
    <p v-if="error">{{ error }}　<router-link to="/sslx">去登录</router-link> <button @click="load">刷新</button></p>
    <template v-else-if="rows">
      <nav><select v-model="filter" aria-label="栏目"><option value="">全部栏目</option>
        <option v-for="(name,key) in names" :key="key" :value="key">{{ name }}</option></select>
        <button v-for="(name,key) in names" :key="key" :disabled="busy" @click="start(key)">＋ {{ name }}</button>
      </nav>
      <article v-for="d in rows.filter(x=>!filter || x.section===filter)" :key="d.id">
        <router-link :to="'/write/'+d.id">
          <h3>{{ d.title || '无标题' }}</h3>
          <small>
            <span class="tag">{{ names[d.section] }}</span>
            <time>{{ new Date(d.updated).toLocaleString() }}</time>
            <span :class="{failed:d.status==='failed'}">{{ d.status==='failed'?'上次发布未确认':d.status==='publishing'?'提交中':d.source?'修订':'草稿' }}</span>
          </small>
        </router-link>
        <button class="quiet remove" :aria-label="'删除草稿 '+(d.title || '无标题')" title="删除草稿"
                :disabled="d.status==='publishing' || deleting" @click="selected=d"><Delete aria-hidden="true"/></button>
      </article>
      <p class="empty" v-if="!rows.some(x=>!filter || x.section===filter)">
        <Document aria-hidden="true"/>还没有草稿，选择上方栏目开始写作。
      </p>
    </template>
    <p v-else>正在读取草稿…</p>
  </section>
    <el-dialog class="site-popup" :model-value="!!selected" title="删除草稿？" width="min(360px, 90vw)"
               align-center append-to-body :show-close="!deleting"
               :close-on-click-modal="!deleting" :close-on-press-escape="!deleting"
               @close="selected=null">
      <p class="delete-note">将删除「{{ selected?.title || '无标题' }}」及本机未同步的内容。已上传的图片会保留。</p>
      <template #footer>
        <el-button :disabled="deleting" @click="selected=null">取消</el-button>
        <el-button type="danger" :loading="deleting" @click="remove">确认删除</el-button>
      </template>
    </el-dialog>
  </main>
</template>
<style scoped>
@import './paper.css';
section { max-width: 864px; margin: auto; padding: 0 var(--content-gutter) 48px; }
header { padding: 16px 0; margin-inline: calc(var(--gutter) - var(--content-gutter)); }
h1 { margin: 32px 0 20px; }
small { color: var(--muted); font-size: 14px; }
nav, article, article small { display: flex; align-items: center; gap: 12px; }
nav { margin-bottom: 24px; flex-wrap: wrap; }
nav select { margin-right: auto; font-size: 15px; }
article {
  margin-bottom: 12px;
  padding-inline: 20px 12px;
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: var(--radius-card);
  box-shadow: var(--shadow-card);
}
article a { flex: 1; min-width: 0; overflow-wrap: anywhere; padding: 20px 0; }
article a:hover h3 { color: var(--accent); }
article small { flex-wrap: wrap; font-size: 13px; margin-top: 8px; gap: 4px 12px; }
.failed { color: var(--danger); }
.remove svg { width: 18px; height: 18px; }
.empty { text-align: center; padding: 64px 8px; color: var(--muted); }
.empty svg { display: block; width: 36px; height: 36px; margin: 0 auto 12px; }
.delete-note { overflow-wrap: anywhere; }
@media (max-width: 540px) {
  header { padding: 10px 0; }
  nav { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
  nav select { grid-column: 1 / -1; width: 100%; }
  nav button { padding-inline: 4px; min-width: 0; }
  article { padding-inline: 16px 4px; gap: 4px; }
  article small { gap: 6px; }
}
</style>
