import { useState, useEffect } from 'react'
import { apiFetch } from '@/lib/api'
import type { Article } from '@/types/news'

export function useTrendingArticles(limit = 10) {
  const [articles, setArticles] = useState<Article[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    apiFetch<Article[]>('/api/news/trending')
      .then((data) => setArticles(data.slice(0, limit)))
      .catch(() => setArticles([]))
      .finally(() => setIsLoading(false))
  }, [limit])

  return { articles, isLoading }
}
