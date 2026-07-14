import type { ComponentType } from 'react'
import type { PageKey } from './routes'
import { DashboardPage } from '@/pages/DashboardPage'
import { ArticlesPage } from '@/pages/ArticlesPage'
import { CategoriesPage } from '@/pages/CategoriesPage'
import { SubcategoriesPage } from '@/pages/SubcategoriesPage'
import { UsersPage } from '@/pages/UsersPage'
import { EpisodesPage } from '@/pages/EpisodesPage'
import { SettingsPage } from '@/pages/SettingsPage'

export const pageComponents: Record<PageKey, ComponentType> = {
  dashboard: DashboardPage,
  articles: ArticlesPage,
  categories: CategoriesPage,
  subcategories: SubcategoriesPage,
  users: UsersPage,
  episodes: EpisodesPage,
  settings: SettingsPage,
}
