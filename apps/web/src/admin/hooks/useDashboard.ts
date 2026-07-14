import { useQuery } from '@tanstack/react-query'
import type { AxiosError } from 'axios'
import apiClient from '@/admin/lib/axios'
import type { Article } from '@/admin/types/news'

interface DashboardCounts {
  totalArticles: number
  totalCategories: number
  totalUsers: number
  totalViews: number
  published: number
  draft: number
}

interface MonthStat {
  month: string
  articles: number
  visitors: number
}

type TopArticle = Pick<
  Article,
  '_id' | 'title' | 'featuredImage' | 'views' | 'createdAt' | 'category'
>

interface DashboardData {
  counts: DashboardCounts
  monthlyStats: MonthStat[]
  topArticles: TopArticle[]
}

const fetchDashboardStats = async (): Promise<DashboardData> => {
  const res = await apiClient.get<{ data: DashboardData }>('/api/dashboard/stats')
  return res.data.data
}

export function useDashboard() {
  return useQuery<DashboardData, AxiosError>({
    queryKey: ['dashboard', 'stats'],
    queryFn: fetchDashboardStats,
    retry: false,
  })
}
