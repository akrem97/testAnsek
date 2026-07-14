import type { Category } from '@/types/news'

export const categories: Category[] = [
  { id: 1, name: 'تكنولوجيا', slug: 'technology',   count: 3 },
  { id: 2, name: 'صحة',       slug: 'health',        count: 1 },
  { id: 3, name: 'بيئة',      slug: 'environment',   count: 2 },
  { id: 4, name: 'أعمال',     slug: 'business',      count: 1 },
  { id: 5, name: 'سياسة',     slug: 'politics',      count: 1 },
  { id: 6, name: 'علوم',      slug: 'science',       count: 1 },
  { id: 7, name: 'رياضة',     slug: 'sports',        count: 0 },
  { id: 8, name: 'فن',        slug: 'art',           count: 0 },
  { id: 9, name: 'مجتمع',     slug: 'society',       count: 0 },
]
