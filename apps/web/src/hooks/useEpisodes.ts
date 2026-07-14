import { useState, useEffect } from 'react'

const BASE = import.meta.env.VITE_API_URL ?? 'http://localhost:3000'
const ITEMS_PER_PAGE = 10

export interface Episode {
  _id: string
  title: string
  slug: string
  youtubeId: string
  description?: string
  episodeNumber?: number
  guestName?: string
  tags: string[]
  publishDate: string
  isFeatured: boolean
  views: number
  createdAt: string
}

export function useEpisodes() {
  const [episodes, setEpisodes] = useState<Episode[]>([])
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [total, setTotal] = useState(0)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    setIsLoading(true)
    const params = new URLSearchParams({ page: String(page), limit: String(ITEMS_PER_PAGE) })
    fetch(`${BASE}/api/episodes?${params}`)
      .then((r) => r.json())
      .then((json) => {
        setEpisodes(json.data ?? [])
        setTotalPages(json.pagination?.pages ?? 1)
        setTotal(json.pagination?.total ?? 0)
      })
      .catch(() => setEpisodes([]))
      .finally(() => setIsLoading(false))
  }, [page])

  return { episodes, isLoading, page, totalPages, total, setPage }
}
