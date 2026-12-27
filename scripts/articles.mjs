import { readFileSync, readdirSync } from 'node:fs'
import { join, resolve, sep } from 'node:path'
import { parse } from 'yaml'
import { splitArticle } from '../src/utils/frontMatter.mjs'

const moduleId = 'virtual:articles'
const resolvedId = '\0' + moduleId

function readCard(root, section, file) {
  const { header, body } = splitArticle(readFileSync(join(root, section, file), 'utf8'))
  const meta = parse(header || '', { maxAliasCount: 0 }) ?? {}
  const slug = file.slice(0, -3)
  const title = meta.title ?? body.match(/^#\s+(.+)$/m)?.[1]?.trim() ?? slug
  const { description = '', cover = '', tags = [], group = '随感', order = 0, date = '' } = meta
  if (!title || ![title, description, cover, group, date].every(v => typeof v === 'string')
      || !Array.isArray(tags) || !tags.every(t => typeof t === 'string')
      || !Number.isFinite(order) || (date && !/^\d{4}-\d{2}-\d{2}$/.test(date))) {
    throw new Error('Check title, description, cover, group, tags, order and date (YYYY-MM-DD)')
  }
  return {
    title, intro: description, href: section + '/' + slug, type: 'md', order, date,
    ...(section === 'wyzx' ? { pic: cover, tags } : { group }),
  }
}

export function articleIndex(root) {
  const result = {}
  for (const section of ['wyzx', 'fgly']) {
    const cards = readdirSync(join(root, section))
      .filter(file => file.endsWith('.md'))
      .map(file => {
        try { return readCard(root, section, file) }
        catch (error) { throw new Error(section + '/' + file + ': ' + error.message) }
      })
    if (section === 'wyzx') {
      const links = JSON.parse(readFileSync(join(root, section, 'links.json'), 'utf8'))
      cards.push(...links)
    }
    result[section] = cards.sort((a, b) => a.order - b.order ||
      (b.date || '').localeCompare(a.date || '') || a.href.localeCompare(b.href, 'en'))
  }
  return result
}

export default function articles() {
  let root
  return {
    name: 'bing16-articles',
    configResolved(config) { root = resolve(config.publicDir, 'article') },
    resolveId(id) { if (id === moduleId) return resolvedId },
    load(id) {
      if (id !== resolvedId) return
      this.addWatchFile(root)
      return 'export default ' + JSON.stringify(articleIndex(root))
    },
    configureServer(server) {
      server.watcher.on('all', (event, file) => {
        if (!['add', 'change', 'unlink'].includes(event) || !file.startsWith(root + sep)
            || !/\.(md|json)$/.test(file)) return
        const mod = server.moduleGraph.getModuleById(resolvedId)
        if (mod) server.moduleGraph.invalidateModule(mod)
        server.ws.send({ type: 'full-reload' })
      })
    },
  }
}
