import { useState, useEffect } from 'react'

type VideoStats = {
  id: string
  viewCount: string
  likeCount: string
  duration?: string
}

const API_KEY = import.meta.env.VITE_YOUTUBE_API_KEY

function formatViews(count: string): string {
  const n = parseInt(count, 10)
  if (isNaN(n)) return '—'
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1).replace(/\.0$/, '') + 'M'
  if (n >= 1_000) return (n / 1_000).toFixed(1).replace(/\.0$/, '') + 'K'
  return n.toString()
}

export function useYoutubeStats(videoIds: string[]) {
  const [stats, setStats] = useState<Record<string, VideoStats>>({})
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    if (!API_KEY || videoIds.length === 0) return

    setIsLoading(true)
    const ids = videoIds.join(',')
    fetch(
      `https://www.googleapis.com/youtube/v3/videos?part=statistics,contentDetails&id=${ids}&key=${API_KEY}`
    )
      .then((r) => r.json())
      .then((data) => {
        const map: Record<string, VideoStats> = {}
        for (const item of data.items ?? []) {
          map[item.id] = {
            id: item.id,
            viewCount: formatViews(item.statistics?.viewCount ?? '0'),
            likeCount: formatViews(item.statistics?.likeCount ?? '0'),
          }
        }
        setStats(map)
      })
      .catch(() => {})
      .finally(() => setIsLoading(false))
  }, [videoIds.join(',')])

  return { stats, isLoading }
}
