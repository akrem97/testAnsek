export type Article = {
  _id: string
  title: string
  slug: string
  shortDescription?: string
  content?: string
  featuredImage?: string
  category?: { _id: string; name: string; slug: string }
  subCategory?: { _id: string; name: string; slug: string }
  tags: string[]
  author?: { _id: string; fullName: string }
  views: number
  isFeatured: boolean
  status: 'published' | 'draft'
  createdAt: string
}

export type Category = {
  _id: string
  name: string
  slug: string
  description?: string
  image?: string
}

export type Subcategory = {
  _id: string
  name: string
  slug: string
  description?: string
  category: { _id: string; name: string; slug: string } | null
}

export type PaginationMeta = {
  total: number
  pages: number
}
