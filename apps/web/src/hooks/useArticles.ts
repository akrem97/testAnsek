import { useState, useEffect } from 'react'
import type { Article, PaginationMeta } from '@/types/news'

const BASE = import.meta.env.VITE_API_URL ?? 'http://localhost:3000'
const ITEMS_PER_PAGE = 6

export function useArticles() {
  const [activeCategory, setActiveCategory] = useState('')
  const [activeSubcategory, setActiveSubcategory] = useState('')
  const [activeTag, setActiveTag] = useState<string | null>(null)
  const [page, setPage] = useState(1)
  const [articles, setArticles] = useState<Article[]>([])
  const [totalPages, setTotalPages] = useState(1)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    setIsLoading(true)
    const params = new URLSearchParams({
      status: 'published',
      limit: String(ITEMS_PER_PAGE),
      page: String(page),
    })
    if (activeCategory) params.set('category', activeCategory)
    if (activeSubcategory) params.set('subCategory', activeSubcategory)
    if (activeTag) params.set('search', activeTag)

    fetch(`${BASE}/api/news?${params}`)
      .then((r) => r.json())
      .then((json: { data: Article[]; pagination: PaginationMeta }) => {
        setArticles(json.data ?? [])
        setTotalPages(json.pagination?.pages ?? 1)
      })
      .catch(() => setArticles([]))
      .finally(() => setIsLoading(false))
  }, [activeCategory, activeSubcategory, activeTag, page])

  function handleCategoryChange(slug: string) {
    setActiveCategory(slug)
    setActiveSubcategory('')
    setActiveTag(null)
    setPage(1)
  }

  function handleSubcategoryChange(slug: string) {
    setActiveSubcategory((prev) => (prev === slug ? '' : slug))
    setActiveTag(null)
    setPage(1)
  }

  function handleTagClick(tag: string) {
    setActiveTag((prev) => (prev === tag ? null : tag))
    setActiveCategory('')
    setActiveSubcategory('')
    setPage(1)
  }

  return {
    articles,
    isLoading,
    activeCategory,
    activeSubcategory,
    activeTag,
    page,
    totalPages,
    handleCategoryChange,
    handleSubcategoryChange,
    handleTagClick,
    setPage,
  }
}
