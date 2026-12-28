<script setup>
import { ElMessageBox } from 'element-plus'
import { ArrowLeftBold, Picture } from '@element-plus/icons-vue'
import { computed, ref, watch, onMounted, onUnmounted, nextTick } from 'vue'
import { onBeforeRouteLeave, useRoute } from 'vue-router'
import { names, api, explain } from './studio'
import { cache } from './cache'
import { onImageError } from '@/config/site'

const id = useRoute().params.id, path = 'drafts/' + id
const d = ref(), error = ref(''), note = ref('正在读取…'), remote = ref()
const publishDialog = ref(false)
const publishing = ref(false)
const leaving = ref(false), dirty = ref(false), locked = ref(false), localWarning = ref('')
const editor = ref(), panel = ref(false), preview = ref(false), images = ref([])
const progress = ref(''), retries = ref([]), deployed = ref('')
const count = computed(() => d.value.content.replace(/\s/g,'').length)
const tags = computed({
  get: () => (d.value.tags || []).join('，'),
  set: v => d.value.tags = v.split(/[,，]/).map(t=>t.trim())
})
let localTimer, idle, deadline, pending, stopped = false
const snapshot = () => JSON.parse(JSON.stringify(d.value))
async function local(action) {
  clearTimeout(localTimer)
  try { return await cache(action, id, action==='put' ? snapshot() : undefined) }
  catch { localWarning.value = '本机缓存不可用，请确认同步后再离开' }
}
function schedule() {
  clearTimeout(idle)
  idle = setTimeout(save,5000)
  deadline ||= setTimeout(save,30000)
}
function clearTimers() {
  clearTimeout(idle)
  clearTimeout(deadline)
  deadline = null
}
const fields = v => JSON.stringify([v.title,v.description,v.date,v.slug,v.order,v.tags,v.cover,v.group,v.content])
watch(()=>d.value && fields(d.value), (_,prev)=>{
  if (!prev || locked.value) return
  dirty.value = true
  note.value = '待同步'
  clearTimeout(localTimer)
  localTimer = setTimeout(()=>local('put'),1000)
  if (!remote.value) schedule()
},{flush:'sync'})
async function save() {
  clearTimers()
  while (pending) await pending
  if (remote.value || !d.value || stopped) return false
  if (!dirty.value) return true
  const sent = snapshot()
  if (sent.order === '') sent.order = 0
  pending = (async()=>{
    note.value = '同步中…'
    try {
      const {data} = await api.put(path,sent)
      d.value.version = data.version
      if (d.value.order==='') d.value.order = 0
      dirty.value = fields(sent)!==fields(d.value)
      note.value = dirty.value ? '待同步' : '已同步 · ' + new Date().toLocaleTimeString()
      await local(dirty.value?'put':'delete')
      if (dirty.value && !stopped) schedule()
      return !dirty.value
    } catch(e) {
      note.value = '同步失败 · ' + explain(e)
      await local('put')
      if ([404,409].includes(e.response?.status)) {
        remote.value = (await api.get(path).catch(()=>null))?.data || {title:'原稿已删除或暂时无法读取'}
      }
      return false
    }
  })()
  try { return await pending } finally { pending = null }
}
async function copy() {
  locked.value = true
  try {
    const {data} = await api.post('drafts',{...snapshot(),slug:''})
    await local('delete')
    dirty.value = false
    history.replaceState(history.state,'','#/write/'+data.id)
    location.reload()
  } catch(e) { error.value = explain(e); locked.value = false }
}
async function ask(message, action) {
  try {
    await ElMessageBox.confirm(message, action + '？', {
      customClass: 'site-popup',
      confirmButtonText: action,
      cancelButtonText: '取消',
      closeOnHashChange: false,
      autofocus: false
    })
    return true
  } catch { return false }
}
async function reload() {
  if (!await ask('本机未同步的修改将被放弃。', '使用服务器版本')) return
  clearTimers()
  dirty.value = false
  await local('delete')
  location.reload()
}
async function publish() {
  if (!publishDialog.value || publishing.value || locked.value || progress.value || remote.value) return
  publishing.value = true
  locked.value = true
  error.value = ''
  try {
    if (!await save()) {
      error.value = remote.value ? '草稿有冲突，请先核对版本' : '草稿未同步，本次没有发布，请重试'
      return
    }
    note.value = '正在提交…'
    const {data} = await api.post(path+'/publish',{version:d.value.version})
    d.value.status = 'published'
    d.value.commit = data.commit
    note.value = '已提交 GitHub，等待 Cloudflare 部署'
    await local('delete')
    checkDeployment(data)
  } catch(e) {
    error.value = explain(e)
    note.value = '发布未确认，请检查后重试'
  } finally {
    publishDialog.value = false
    publishing.value = false
    locked.value = d.value.status==='published'
  }
}
async function checkDeployment(data) {
  for (let i=0;i<18 && !stopped;i++) {
    await new Promise(r=>setTimeout(r,10000))
    if (stopped) return
    try {
      const res = await fetch('/'+data.path+'?v='+data.commit,{cache:'no-store'})
      if (!res.ok) continue
      const bytes = await crypto.subtle.digest('SHA-256',await res.arrayBuffer())
      if (Array.from(new Uint8Array(bytes),b=>b.toString(16).padStart(2,'0')).join('')===data.digest) {
        deployed.value = '正式站正文已更新，请刷新栏目查看'
        return
      }
    } catch { /* retry during deployment */ }
  }
  deployed.value = '暂未确认上线，请查看 Cloudflare 构建记录'
}
function insert(left,right='',placeholder='') {
  const box = editor.value
  if (!box || locked.value) return
  const a = box.selectionStart, b = box.selectionEnd
  const body = d.value.content, text = body.slice(a,b) || placeholder
  d.value.content = body.slice(0,a)+left+text+right+body.slice(b)
  preview.value = false
  nextTick(()=>{ box.focus(); box.setSelectionRange(a+left.length,a+left.length+text.length) })
}
function picture(url) { insert('\n![图片]('+url+')\n') }
async function upload(files) {
  if (locked.value || progress.value) return
  error.value = ''
  for (const file of Array.from(files)) {
    if (!/^image\/(jpeg|png|gif|webp)$/.test(file.type) || file.size>20*1024*1024) {
      error.value = '仅支持 20 MB 以内的 PNG、JPEG、GIF、WebP'
      continue
    }
    const form = new FormData()
    form.append('file',file)
    form.append('draftId',id)
    progress.value = '上传中…'
    try {
      const {data} = await api.post('images/upload',form,{
        onUploadProgress: e=>progress.value='上传 '+Math.round((e.progress||0)*100)+'%'
      })
      images.value.unshift(data)
      picture(data.url)
      await nextTick()
    } catch(e) { retries.value.push(file); error.value=explain(e) }
    finally { progress.value='' }
  }
}
function paste(e) {
  if (e.clipboardData.files.length) { e.preventDefault(); upload(e.clipboardData.files) }
}
function shortcut(e) {
  if ((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='s') {
    e.preventDefault()
    if (!locked.value) save()
  }
}
function unload(e) {
  if (dirty.value) local('put')
  if (dirty.value || progress.value || publishing.value) { e.preventDefault(); e.returnValue=true }
}
onBeforeRouteLeave(async()=>{
  if (publishing.value || leaving.value) return false
  if (publishDialog.value) {
    publishDialog.value = false
    return false
  }
  if (!dirty.value && !progress.value) return
  leaving.value = true
  try {
    if (progress.value) return await ask('图片仍在上传，离开后可能无法插入正文。', '离开编辑页')
    if (!await save()) return await ask('草稿尚未同步，离开后其他设备可能看不到最新修改。', '离开编辑页')
  } finally { leaving.value = false }
})
const reconnect = ()=>{ if (dirty.value && !locked.value) save() }
onMounted(async()=>{
  window.addEventListener('keydown',shortcut)
  window.addEventListener('beforeunload',unload)
  window.addEventListener('online',reconnect)
  try {
    const {data} = await api.get(path)
    const backup = await local('get')
    if (backup && fields(backup)!==fields(data)) {
      d.value = backup
      dirty.value = true
      note.value = '已恢复本机修改'
      if (backup.version!==data.version || !['draft','failed'].includes(data.status)) remote.value = data
      else schedule()
    } else {
      if (backup) await local('delete')
      d.value = data
      locked.value = !['draft','failed'].includes(data.status)
      note.value = data.status==='failed'?'上次发布未确认，可重试':locked.value?'提交状态 · '+data.status:'已同步'
    }
    images.value = (await api.get(path+'/images')).data
  } catch(e) { error.value = explain(e) }
})
onUnmounted(()=>{
  stopped=true
  clearTimers()
  clearTimeout(localTimer)
  if (dirty.value) local('put')
  window.removeEventListener('keydown',shortcut)
  window.removeEventListener('beforeunload',unload)
  window.removeEventListener('online',reconnect)
})
</script>
<template>
  <main class="paper workspace">
    <header>
      <span v-if="leaving" class="back" role="status">保存中…</span>
      <router-link v-else class="back" to="/drafts"><ArrowLeftBold aria-hidden="true"/>草稿箱</router-link>
      <div class="status">
        <router-link v-if="d" :to="'/'+d.section">{{ names[d.section] }}</router-link>
        <small role="status">{{ progress || deployed || note }}</small>
      </div>
      <template v-if="d && !locked">
        <button @click="panel=!panel">{{ panel?'收起':'设置' }}</button>
        <button :disabled="!!remote" @click="save">保存</button>
        <button class="primary" :disabled="!!progress || !!remote || leaving"
                @click="publishDialog=true">发布</button>
      </template>
      <router-link v-if="d?.commit" :to="'/article/'+d.section+'/'+d.slug">查看文章 ↗</router-link>
    </header>
    <el-dialog v-if="d" v-model="publishDialog" class="site-popup" title="确认发布文章？"
               width="min(360px, 90vw)" align-center append-to-body
               :show-close="!publishing" :close-on-click-modal="!publishing"
               :close-on-press-escape="!publishing">
      <p class="publish-note">将「{{ d.title || '无标题' }}」公开发布到「{{ names[d.section] }}」。</p>
      <p v-if="remote" role="alert">草稿版本有冲突，请取消并核对内容。</p>
      <template #footer>
        <el-button :disabled="publishing" @click="publishDialog=false">取消</el-button>
        <el-button type="primary" :loading="publishing" :disabled="!!remote || !!progress" @click="publish">
          {{ publishing ? (dirty ? '保存中…' : '发布中…') : '确认发布' }}
        </el-button>
      </template>
    </el-dialog>
    <p v-if="error || localWarning" role="alert">{{ error }} {{ localWarning }}
      <router-link to="/sslx" target="_blank">去登录</router-link>
      <button v-if="retries.length" @click="upload(retries.splice(0))">重试上传</button>
    </p>
    <details v-if="remote" open><summary>版本冲突 · 已暂停同步，下方编辑区保留本机内容</summary>
      <pre>{{ remote.title }} · {{ remote.slug }} · {{ remote.date }}
{{ remote.description }}
{{ remote.content }}</pre>
      <button @click="copy">本机内容另存新稿</button> <button @click="reload">使用服务器版本</button>
    </details>
    <template v-if="d">
      <input v-model="d.title" class="title" placeholder="写下标题" :disabled="locked">
      <nav v-if="!locked" aria-label="Markdown 工具栏">
        <button class="toggle" @click="preview=!preview">{{ preview?'编辑':'预览' }}</button>
        <button @click="insert('## ','','小标题')">标题</button>
        <button aria-label="加粗" @click="insert('**','**','粗体')"><b>B</b></button>
        <button @click="insert('> ')">引用</button>
        <button @click="insert('- ')">列表</button>
        <button @click="insert('[','](https://)','链接')">链接</button>
        <button class="image-button" aria-label="上传图片" @click="$refs.file.click()" :disabled="!!progress">
          <Picture aria-hidden="true"/><span>图片</span>
        </button>
        <input ref="file" type="file" hidden multiple accept="image/png,image/gif,image/webp,image/jpeg" @change="upload($event.target.files); $event.target.value=''">
      </nav>
      <small v-if="!locked" class="hint">可粘贴或拖入图片 · 图片公开，删稿后仍保留</small>
      <section :class="{preview:preview || d.status==='published'}">
        <textarea v-model="d.content" ref="editor" :readonly="locked" placeholder="用 Markdown 开始写作…" @paste="paste" @dragover.prevent @drop.prevent="upload($event.dataTransfer.files)"/>
        <div class="render" @error.capture="onImageError({ currentTarget: $event.target })">
          <v-md-editor :model-value="d.content" mode="preview"/>
        </div>
        <aside v-if="panel && !locked">
          <button @click="panel=false">完成</button>
          <label>摘要<textarea rows="3" v-model="d.description"/></label>
          <label>文章标识<input v-model="d.slug" :disabled="!!d.source" placeholder="英文、数字、短横线、下划线"></label>
          <label>日期<input type="date" v-model="d.date"></label>
          <label>排序 · 数字小的在前<input type="number" step="1" v-model.number="d.order"></label>
          <template v-if="d.section==='wyzx'">
            <label>标签<input v-model="tags" placeholder="用逗号分隔"></label>
            <label>封面<input v-model="d.cover" placeholder="HTTPS 或站内路径"></label>
          </template>
          <label v-else>分组<select v-model="d.group"><option v-for="g in ['电影','书籍','音乐','随感']" :key="g">{{ g }}</option></select></label>
          <h3>本稿图片</h3>
          <p v-if="!images.length">上传后可在这里复用图片。</p>
          <figure v-for="img in images" :key="img.key">
            <img :src="img.url" loading="lazy" alt="" @error="onImageError">
            <button @click="picture(img.url)">插入</button>
            <button v-if="d.section==='wyzx'" @click="d.cover=img.url">设为封面</button>
          </figure>
        </aside>
      </section>
      <footer>{{ count }} 字　约 {{ Math.max(1,Math.ceil(count/400)) }} 分钟阅读　·　{{ d.slug }}.md</footer>
    </template>
  </main>
</template>
<style scoped>
@import './paper.css';
.publish-note{overflow-wrap:anywhere}
.workspace{display:flex;flex-direction:column;padding:0 clamp(12px,3vw,60px);gap:10px}
header,nav,figure{display:flex;align-items:center;gap:10px}
header{padding:14px 0;border-bottom:1px solid #8883;flex-wrap:wrap}
.back,.status,.image-button{display:flex;align-items:center;gap:6px}
.back{min-height:44px;padding:0 10px 0 6px;border-radius:8px;white-space:nowrap}
.back svg{width:16px;height:16px;pointer-events:none}
.status{margin-right:auto;gap:14px;overflow-wrap:anywhere}
.image-button svg{width:19px;height:19px}
header button,nav button{flex:none}
.back:active,nav button:active{background:#ea585721}
.hint{font-size:12px}
nav{overflow-x:auto;flex-shrink:0;white-space:nowrap}
small,footer{font-size:13px;opacity:.8}
footer{padding-bottom:14px;overflow-wrap:anywhere}
.title{font-size:clamp(24px,3vw,36px);border:0;font-weight:600;width:100%}
section{display:flex;flex:1;min-height:260px;border-block:1px solid #8883}
section>textarea,.render{width:50%;overflow:auto}
section>textarea{resize:none;border:0;border-right:1px solid #8883;font:16px/1.9 monospace;padding:24px 20px}
aside{width:320px;max-width:100%;padding:18px;overflow:auto}
label,h3{display:block;margin:16px 0 6px}
label>*{display:block;width:100%;margin-top:5px}
img{width:62px;height:62px;object-fit:cover;border-radius:6px}
figure{margin:8px 0}
details,p[role]{padding:10px;background:#ffb13b22}
pre{max-height:20vh;overflow:auto;white-space:pre-wrap}
.toggle{display:none}
@media(max-width:1000px){
aside{position:fixed;inset:0 0 0 auto;background:var(--color-background,#fff);box-shadow:0 0 40px #0002;z-index:2}
}
@media(max-width:750px){
.toggle{display:block}
.workspace{gap:6px}
header{gap:0 6px;font-size:15px;padding:6px 0 0}
.back{margin-right:auto;margin-left:-4px}
.status{order:9;width:100%;font-size:13px;gap:10px}
.status a{display:flex;align-items:center;min-height:40px;flex:none;color:var(--el-color-primary)}
.status small{border-left:1px solid #8885;padding-left:10px;line-height:1.4}
header button{min-height:44px;padding:0 clamp(8px,2.6vw,14px);border:none;background:transparent}
header .primary{background:#c04540;border-radius:9px}
.title{padding:8px 2px}
nav{display:grid;grid-template-columns:repeat(7,minmax(40px,1fr));gap:0;background:var(--color-background-mute);border-radius:10px}
nav button{padding:0;min-height:44px;font-size:14px;border:none;background:transparent}
nav b{font:bold 18px Georgia,serif}
.toggle{color:var(--el-color-primary);font-weight:600}
.image-button{justify-content:center}
.image-button span{display:none}
.hint{padding:2px 0;line-height:1.5}
aside button{min-height:44px}
section>textarea,.render{width:100%;padding:10px 0;border:0}
.render,.preview>textarea{display:none}
.preview .render{display:block}
}
</style>
