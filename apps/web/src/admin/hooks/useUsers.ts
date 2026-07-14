import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import apiClient from '@/admin/lib/axios'
import type { User } from '@/admin/types/user'
import { userKeys } from './queryKeys'

const fetchUsers = async (): Promise<User[]> => {
  const res = await apiClient.get<{ data: User[] }>('/api/users')
  return res.data.data
}

export function useUsers() {
  return useQuery<User[], Error>({
    queryKey: userKeys.lists(),
    queryFn: fetchUsers,
  })
}

export function useCreateUser() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (formData: FormData) =>
      apiClient.post('/api/users', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: userKeys.lists() })
    },
  })
}

export function useUpdateUser() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, formData }: { id: string; formData: FormData }) =>
      apiClient.put(`/api/users/${id}`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: userKeys.lists() })
    },
  })
}

export function useDeleteUser() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => apiClient.delete(`/api/users/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: userKeys.lists() })
    },
  })
}
