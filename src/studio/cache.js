// Only store unsynced work. Never copy credentials into IndexedDB.
let opening
export async function cache(action, id, draft) {
  opening ??= new Promise((resolve, reject) => {
    const req = indexedDB.open('bing16-studio', 1)
    req.onupgradeneeded = () => req.result.createObjectStore('drafts')
    req.onsuccess = () => resolve(req.result)
    req.onerror = () => reject(req.error)
  })
  const db = await opening
  return new Promise((resolve, reject) => {
    const tx = db.transaction('drafts', 'readwrite')
    const store = tx.objectStore('drafts')
    const req = action === 'put' ? store.put(draft, id) : store[action](id)
    tx.oncomplete = () => resolve(req.result)
    tx.onabort = () => reject(tx.error)
  })
}
