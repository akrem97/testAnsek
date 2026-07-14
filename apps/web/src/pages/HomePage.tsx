import { ArticleList } from '@/sections/ArticleList'
import { HeroFeaturedGrid } from '@/sections/HeroFeaturedGrid'
import { NewsCarousel } from '@/sections/NewsCarousel'
import { TrendingCarousel } from '@/sections/TrendingCarousel'

export function HomePage() {
  return (
    <>
      <HeroFeaturedGrid />
      <TrendingCarousel />
      <NewsCarousel />
      <ArticleList />
    </>
  )
}
