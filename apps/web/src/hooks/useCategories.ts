import { useState, useEffect } from 'react'
import { apiFetch } from '@/lib/api'
import type { Category } from '@/types/news'

export function useCategories() {
  const [categories, setCategories] = useState<Category[]>([])

  useEffect(() => {
    apiFetch<Category[]>('/api/categories')
      .then(setCategories)
      .catch(() => setCategories([]))
  }, [])

  return { categories }
}
