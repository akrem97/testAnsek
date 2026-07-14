import type { LucideIcon } from 'lucide-react'
import { LayoutDashboard, Newspaper, Tags, Layers, Users, PlayCircle, Settings } from 'lucide-react'

export type AppPath =
  | '/'
  | '/articles'
  | '/categories'
  | '/subcategories'
  | '/users'
  | '/episodes'
  | '/settings'
export type PageKey =
  | 'dashboard'
  | 'articles'
  | 'categories'
  | 'subcategories'
  | 'users'
  | 'episodes'
  | 'settings'

type NavPage = {
  path: AppPath
  key: PageKey
  label: string
  Icon: LucideIcon
}

export const pages: NavPage[] = [
  { path: '/', key: 'dashboard', label: 'لوحة التحكم', Icon: LayoutDashboard },
  { path: '/articles', key: 'articles', label: 'المقالات', Icon: Newspaper },
  { path: '/categories', key: 'categories', label: 'التصنيفات', Icon: Tags },
  { path: '/subcategories', key: 'subcategories', label: 'التصنيفات الفرعية', Icon: Layers },
  { path: '/episodes', key: 'episodes', label: 'البودكاست', Icon: PlayCircle },
  { path: '/users', key: 'users', label: 'المستخدمون', Icon: Users },
  { path: '/settings', key: 'settings', label: 'الإعدادات', Icon: Settings },
]

const allRoutes: Record<string, PageKey> = {
  ...Object.fromEntries(pages.map(({ path, key }) => [path, key])),
  '/settings': 'settings',
}

export function normalizePath(pathname: string): AppPath {
  return pathname in allRoutes ? (pathname as AppPath) : '/'
}

export const routes = allRoutes as Record<AppPath, PageKey>
