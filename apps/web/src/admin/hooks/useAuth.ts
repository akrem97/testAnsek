import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import apiClient from '@/admin/lib/axios'
import { authKeys } from './queryKeys'

interface User {
  id: string
  fullName: string
  email: string
  role: string
}

const fetchMe = async (): Promise<User> => {
  const res = await apiClient.get<{ data: User }>('/api/auth/me')
  return res.data.data
}

export function useMe() {
  return useQuery<User, Error>({
    queryKey: authKeys.me(),
    queryFn: fetchMe,
    retry: false,
    staleTime: 1000 * 60 * 5,
  })
}

export function useLogin() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (credentials: { email: string; password: string }) =>
      apiClient.post('/api/auth/login', credentials),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: authKeys.me(), exact: true })
      queryClient.refetchQueries({ queryKey: authKeys.me(), exact: true })
    },
  })
}

export function useLogout() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: () => apiClient.post('/api/auth/logout'),
    onSettled: () => {
      queryClient.setQueryData(authKeys.me(), null)
      queryClient.clear()
    },
  })
}
