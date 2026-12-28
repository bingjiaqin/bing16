import axios from 'axios'
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { site } from '@/config/site'

export const names = { wyzx: '乌有之乡', fgly: '浮光掠影' }
export const api = axios.create({ baseURL: site.api + '/blog/', timeout: 90000 })
api.interceptors.request.use(config => {
  const token = localStorage.getItem('GT_ACCESS_TOKEN')
  if (!token) throw new Error('请先在「随思乱想」使用站长账号登录')
  config.headers.Authorization = 'token ' + token
  return config
})
export const explain = e => e.response?.data?.message || e.message || '网络异常，请重试'

export function useStudio(check = true) {
  const admin = ref(false), busy = ref(false)
  const editing = ref(null)
  const router = useRouter()
  onMounted(async () => {
    if (!check || !localStorage.getItem('GT_ACCESS_TOKEN')) return
    try { admin.value = (await api.get('admin/me')).data.admin }
    catch { admin.value = false }
  })
  async function start(section, href) {
    if (busy.value) return
    busy.value = true
    editing.value = href || null
    try {
      const date = new Date().toLocaleDateString('sv-SE')
      const { data } = href ? await api.post('articles/' + href + '/edit')
        : await api.post('drafts', { section, date, group: '随感', tags: [] })
      await router.push('/write/' + data.id)
    } catch (e) { ElMessage.error(explain(e)) }
    finally {
      editing.value = null
      busy.value = false
    }
  }
  return { admin, start, busy, editing }
}
