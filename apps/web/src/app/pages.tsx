import type { ComponentType } from 'react'
import { BlogPage } from '@/pages/BlogPage'
import { ContactPage } from '@/pages/ContactPage'
import { HomePage } from '@/pages/HomePage'
import { PodcastPage } from '@/pages/PodcastPage'
import { SinglePage } from '@/pages/SinglePage'
import type { PageKey } from './routes'

export const pageComponents: Record<PageKey, ComponentType> = {
  home: HomePage,
  blog: BlogPage,
  podcast: PodcastPage,
  single: SinglePage,
  contact: ContactPage,
}
