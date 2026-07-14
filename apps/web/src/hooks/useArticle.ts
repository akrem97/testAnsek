import { useState, useEffect } from 'react'
import { apiFetch } from '@/lib/api'
import type { Article } from '@/types/news'

export function useArticle(slug: string) {
  const [article, setArticle] = useState<Article | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [notFound, setNotFound] = useState(false)

  useEffect(() => {
    if (!slug) return
    setIsLoading(true)
    setNotFound(false)
    apiFetch<Article>(`/api/news/${slug}`)
      .then(setArticle)
      .catch(() => setNotFound(true))
      .finally(() => setIsLoading(false))
  }, [slug])

  return { article, isLoading, notFound }
}
