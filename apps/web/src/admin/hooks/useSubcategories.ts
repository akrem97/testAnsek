import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import apiClient from '@/admin/lib/axios'
import type { Subcategory } from '@/admin/types/news'
import { subcategoryKeys } from './queryKeys'

const fetchSubcategories = async (): Promise<Subcategory[]> => {
  const res = await apiClient.get<{ data: Subcategory[] }>('/api/subcategories')
  return res.data.data
}

export function useSubcategories() {
  return useQuery<Subcategory[], Error>({
    queryKey: subcategoryKeys.lists(),
    queryFn: fetchSubcategories,
  })
}

export function useCreateSubcategory() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (body: { name: string; category: string; description?: string }) =>
      apiClient.post('/api/subcategories', body),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: subcategoryKeys.lists() })
    },
  })
}

export function useUpdateSubcategory() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({
      id,
      body,
    }: {
      id: string
      body: { name?: string; category?: string; description?: string }
    }) => apiClient.put(`/api/subcategories/${id}`, body),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: subcategoryKeys.lists() })
    },
  })
}

export function useDeleteSubcategory() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => apiClient.delete(`/api/subcategories/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: subcategoryKeys.lists() })
    },
  })
}
