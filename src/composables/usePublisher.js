import { ref, computed, onMounted, onUnmounted } from 'vue';
import axios from 'axios';
import { ElMessage } from 'element-plus';
import { site } from '@/config/site';

const prefix = 'bing16:pending:' + site.api + ':';
const errors = {
  400: '请检查随想内容',
  401: '请重新登录 GitHub 后重试',
  403: '当前账号没有发布权限',
  409: '发布编号冲突，请先核对 GitHub 提交',
};

export function usePublisher() {
  const textarea = ref('');
  const sending = ref(false);
  const pending = ref([]);
  const retry = computed(() => pending.value.find(d => d.data === textarea.value));

  function refresh() {
    const entries = [];
    try {
      for (const key of Object.keys(localStorage)) {
        if (!key.startsWith(prefix)) continue;
        try {
          const draft = JSON.parse(localStorage.getItem(key));
          if (typeof draft.data === 'string' && prefix + draft.requestId === key) entries.push(draft);
        } catch { /* A damaged draft must not hide the others. */ }
      }
    } catch { return; }
    pending.value = entries.sort((a, b) => b.created - a.created);
  }
  onMounted(() => {
    refresh();
    if (pending.value.length) textarea.value = pending.value[0].data;
    window.addEventListener('storage', refresh);
  });
  onUnmounted(() => window.removeEventListener('storage', refresh));

  function discard(draft) {
    localStorage.removeItem(prefix + draft.requestId);
    refresh();
  }

  async function submit() {
    if (sending.value || !textarea.value.trim()) return;
    sending.value = true;
    let draft;
    try {
      draft = retry.value || {
        requestId: Array.from(crypto.getRandomValues(new Uint8Array(16)), n => n.toString(16).padStart(2, '0')).join(''),
        data: textarea.value,
        created: Date.now(),
      };
      localStorage.setItem(prefix + draft.requestId, JSON.stringify(draft));
      refresh();
      const token = localStorage.getItem('GT_ACCESS_TOKEN');
      if (!token) {
        ElMessage.warning('草稿已保存在本机，请登录后重试');
        return;
      }
      const response = await axios.post(site.api + '/blog/sslx',
        { data: draft.data, requestId: draft.requestId },
        { headers: { Authorization: 'token ' + token }, timeout: 95000 });
      if (response.data?.status !== 'success') throw new Error('Publish not confirmed');
      discard(draft);
      textarea.value = '';
      ElMessage.success('已提交，站点部署后刷新即可查看');
    } catch (error) {
      if (!retry.value) {
        ElMessage.error('无法保存本机草稿，请先复制内容并检查浏览器存储');
        return;
      }
      const reason = errors[error.response?.status] || '未确认发布结果，请稍后按原文重试';
      ElMessage.error(reason + '。草稿已保存在此浏览器');
    } finally {
      sending.value = false;
    }
  }
  return { textarea, sending, pending, retry, submit, discard };
}
