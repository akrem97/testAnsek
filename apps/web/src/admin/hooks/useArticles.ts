import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import apiClient from '@/admin/lib/axios'
import type { Article } from '@/admin/types/news'
import { articleKeys } from './queryKeys'

const fetchArticles = async (): Promise<Article[]> => {
  const res = await apiClient.get<{ data: Article[] }>('/api/news', {
    params: { limit: 1000, status: 'all' },
  })
  return res.data.data
}

export function useArticles() {
  return useQuery<Article[], Error>({
    queryKey: articleKeys.lists(),
    queryFn: fetchArticles,
  })
}

export function useCreateArticle() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (formData: FormData) =>
      apiClient.post('/api/news', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: articleKeys.lists() })
    },
  })
}

export function useUpdateArticle() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, formData }: { id: string; formData: FormData }) =>
      apiClient.put(`/api/news/${id}`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: articleKeys.lists() })
    },
  })
}

export function useDeleteArticle() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => apiClient.delete(`/api/news/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: articleKeys.lists() })
    },
  })
}
