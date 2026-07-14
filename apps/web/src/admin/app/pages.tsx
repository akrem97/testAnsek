import type { ComponentType } from 'react'
import type { PageKey } from './routes'
import { DashboardPage } from '@/admin/pages/DashboardPage'
import { ArticlesPage } from '@/admin/pages/ArticlesPage'
import { CategoriesPage } from '@/admin/pages/CategoriesPage'
import { SubcategoriesPage } from '@/admin/pages/SubcategoriesPage'
import { UsersPage } from '@/admin/pages/UsersPage'
import { EpisodesPage } from '@/admin/pages/EpisodesPage'
import { SettingsPage } from '@/admin/pages/SettingsPage'

export const pageComponents: Record<PageKey, ComponentType> = {
  dashboard: DashboardPage,
  articles: ArticlesPage,
  categories: CategoriesPage,
  subcategories: SubcategoriesPage,
  users: UsersPage,
  episodes: EpisodesPage,
  settings: SettingsPage,
}
