import { posts } from '#lib/server/posts.js'

export function load() {
  return { posts: posts.map(({ title, description, slug, cover }) => ({ title, description, slug, cover })) }
}
