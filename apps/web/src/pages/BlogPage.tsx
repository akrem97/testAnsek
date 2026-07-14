import { ArticleList } from '@/sections/ArticleList'
import { NewsCarousel } from '@/sections/NewsCarousel'

export function BlogPage() {
  return (
    <>
      <ArticleList />
      <NewsCarousel titleKey="sections.trending" />
    </>
  )
}
