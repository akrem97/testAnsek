import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import apiClient from '@/admin/lib/axios'
import type { Category } from '@/admin/types/news'
import { categoryKeys } from './queryKeys'

const fetchCategories = async (): Promise<Category[]> => {
  const res = await apiClient.get<{ data: Category[] }>('/api/categories')
  return res.data.data
}

export function useCategories() {
  return useQuery<Category[], Error>({
    queryKey: categoryKeys.lists(),
    queryFn: fetchCategories,
  })
}

export function useCreateCategory() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (formData: FormData) =>
      apiClient.post('/api/categories', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: categoryKeys.lists() })
    },
  })
}

export function useUpdateCategory() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, formData }: { id: string; formData: FormData }) =>
      apiClient.put(`/api/categories/${id}`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: categoryKeys.lists() })
    },
  })
}

export function useDeleteCategory() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => apiClient.delete(`/api/categories/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: categoryKeys.lists() })
    },
  })
}
