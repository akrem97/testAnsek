import { useEffect, useState } from 'react'
import { apiFetch } from '@/lib/api'

export interface SocialLink {
  platform: string
  label: string
  icon: string
  url: string
}

const DEFAULT_SOCIAL_LINKS: SocialLink[] = [
  { platform: 'facebook', label: 'Facebook', icon: 'fa-facebook', url: 'https://facebook.com' },
  { platform: 'instagram', label: 'Instagram', icon: 'fa-instagram', url: 'https://instagram.com' },
  { platform: 'twitter', label: 'Twitter', icon: 'fa-twitter', url: 'https://twitter.com' },
  { platform: 'youtube', label: 'YouTube', icon: 'fa-youtube-play', url: 'https://youtube.com' },
]

export function useSocialLinks() {
  const [links, setLinks] = useState<SocialLink[]>(DEFAULT_SOCIAL_LINKS)

  useEffect(() => {
    let cancelled = false
    apiFetch<{ socialLinks: SocialLink[] }>('/api/settings')
      .then((data) => {
        if (!cancelled && Array.isArray(data.socialLinks) && data.socialLinks.length > 0) {
          setLinks(data.socialLinks)
        }
      })
      .catch(() => {
        // keep default links on failure
      })
    return () => {
      cancelled = true
    }
  }, [])

  return links
}
