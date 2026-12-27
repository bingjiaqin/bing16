// Only the build reads YAML. The browser strips the same header before Markdown rendering.
export function splitArticle(source) {
  const text = source.replace(/^\uFEFF/, '')
  if (!/^---[ \t]*\r?\n/.test(text)) return { body: text }
  const match = text.match(/^---[ \t]*\r?\n([\s\S]*?)^---[ \t]*(?:\r?\n|$)/m)
  if (!match) throw new Error('Missing closing --- in article header')
  return { header: match[1], body: text.slice(match[0].length) }
}
