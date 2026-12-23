import MarkdownIt from 'markdown-it'
import { parse } from 'yaml'

const markdown = new MarkdownIt({ html: false })
const files = import.meta.glob('../posts/*.md', { eager: true, query: '?raw', import: 'default' })

export const posts = Object.entries(files).map(([path, source]) => {
  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n/.exec(source)
  if (!match) throw new Error('Missing front matter in ' + path)
  return {
    ...parse(match[1]),
    slug: path.split('/').pop().slice(0, -3),
    html: markdown.render(source.slice(match[0].length)),
  }
}).sort((a, b) => String(b.date).localeCompare(String(a.date)))
