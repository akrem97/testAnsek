import { useState, useEffect } from 'react'
import { apiFetch } from '@/lib/api'
import type { Subcategory } from '@/types/news'

export function useSubcategories(categoryId?: string) {
  const [subcategories, setSubcategories] = useState<Subcategory[]>([])

  useEffect(() => {
    const params = categoryId ? `?category=${categoryId}` : ''
    apiFetch<Subcategory[]>(`/api/subcategories${params}`)
      .then(setSubcategories)
      .catch(() => setSubcategories([]))
  }, [categoryId])

  return { subcategories }
}
