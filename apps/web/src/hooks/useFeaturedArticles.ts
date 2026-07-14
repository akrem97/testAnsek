import { useState, useEffect } from 'react'
import { apiFetch } from '@/lib/api'
import type { Article } from '@/types/news'

export function useFeaturedArticles() {
  const [articles, setArticles] = useState<Article[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    apiFetch<Article[]>('/api/news/featured')
      .then(setArticles)
      .catch(() => setArticles([]))
      .finally(() => setIsLoading(false))
  }, [])

  return { articles, isLoading }
}
