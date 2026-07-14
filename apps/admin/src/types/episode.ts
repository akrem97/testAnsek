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
