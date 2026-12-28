<script setup>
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
    <router-link to="/wyzx">乌有之乡</router-link>　<router-link to="/fgly">浮光掠影</router-link>
    <h1>草稿箱</h1>
    <p v-if="error">{{ error }}　<router-link to="/sslx">去登录</router-link> <button @click="load">刷新</button></p>
    <template v-else-if="rows">
      <nav><select v-model="filter" aria-label="栏目"><option value="">全部栏目</option>
        <option v-for="(name,key) in names" :key="key" :value="key">{{ name }}</option></select>
        <button v-for="(name,key) in names" :key="key" :disabled="busy" @click="start(key)">＋ {{ name }}</button>
      </nav>
      <article v-for="d in rows.filter(x=>!filter || x.section===filter)" :key="d.id">
        <router-link :to="'/write/'+d.id">{{ d.title || '无标题' }}
          <small>{{ names[d.section] }} · {{ new Date(d.updated).toLocaleString() }} · {{ d.status==='failed'?'上次发布未确认':d.status==='publishing'?'提交中':d.source?'修订':'草稿' }}</small>
        </router-link>
        <button :disabled="d.status==='publishing' || deleting" @click="selected=d">删除</button>
      </article>
      <p v-if="!rows.some(x=>!filter || x.section===filter)">还没有草稿，选择上方栏目开始写作。</p>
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
section{max-width:780px;margin:6vh auto;padding:24px}
h1{margin:30px 0;font:600 32px serif}
nav,article{display:flex;gap:10px;align-items:center;flex-wrap:wrap;padding:20px 0;border-bottom:1px solid #8883}
article a{flex:1;overflow-wrap:anywhere;font-size:19px}
small{display:block;opacity:.7;font-size:13px;margin-top:6px}
section p{margin-top:30px}
article button{min-height:44px}
.delete-note{overflow-wrap:anywhere}
</style>
