import { test } from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { articleIndex } from '../scripts/articles.mjs'
import { splitArticle } from '../src/utils/frontMatter.mjs'

test('indexes additions, edits and deletions without changing article paths', t => {
  const root = mkdtempSync(join(tmpdir(), 'articles-'))
  t.after(() => rmSync(root, { recursive: true, force: true }))
  for (const section of ['wyzx', 'fgly']) mkdirSync(join(root, section))
  const file = join(root, 'wyzx', 'example.md')
  const body = '# Heading\r\n\r\n---\r\nBody'
  const source = '---\r\ntitle: Title\r\norder: 10\r\ntags: [Vue]\r\n---\r\n' + body
  writeFileSync(file, source)
  writeFileSync(join(root, 'wyzx/new.md'), '# New')
  writeFileSync(join(root, 'wyzx/links.json'), '[{"href":"page.html","order":20}]')
  writeFileSync(join(root, 'fgly/book.md'), '---\ngroup: 书籍\n---\n# Book')
  const cards = articleIndex(root)
  assert.equal(splitArticle(source).body, body)
  assert.equal(splitArticle(body).body, body)
  assert.deepEqual(cards.wyzx.map(c => c.href), ['wyzx/new', 'wyzx/example', 'page.html'])
  assert.equal(cards.wyzx[1].title, 'Title')
  assert.equal(cards.fgly[0].group, '书籍')
  writeFileSync(file, '# Changed')
  assert.equal(articleIndex(root).wyzx.find(c => c.href === 'wyzx/example').title, 'Changed')
  writeFileSync(file, '---\ntitle: bad')
  assert.throws(() => articleIndex(root), /wyzx\/example.md/)
  rmSync(file)
  assert.equal(articleIndex(root).wyzx.length, 2)
})
