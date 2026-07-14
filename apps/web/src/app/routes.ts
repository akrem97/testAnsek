export const pages = [
  { path: '/', key: 'home', labelKey: 'nav.home', inNav: true },
  { path: '/blog', key: 'blog', labelKey: 'nav.blog', inNav: true },
  { path: '/podcast', key: 'podcast', labelKey: 'nav.podcast', inNav: true },
  { path: '/contact', key: 'contact', labelKey: 'nav.contact', inNav: true },
  { path: '/single', key: 'single', labelKey: 'nav.article', inNav: false },
] as const

export const routes = Object.fromEntries(pages.map(({ path, key }) => [path, key])) as Record<
  (typeof pages)[number]['path'],
  (typeof pages)[number]['key']
>

export type AppPath = (typeof pages)[number]['path']
export type PageKey = (typeof pages)[number]['key']

export function normalizePath(pathname: string): AppPath {
  if (pathname in routes) return pathname as AppPath
  if (pathname.startsWith('/article/')) return '/single'
  return '/'
}
