import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import apiClient from '@/admin/lib/axios'
import type { Episode } from '@/admin/types/episode'
import { episodeKeys } from './queryKeys'

const PER_PAGE = 8

interface EpisodesResponse {
  data: Episode[]
  pagination: { page: number; limit: number; total: number; pages: number }
}

const fetchEpisodes = async (page: number): Promise<EpisodesResponse> => {
  const res = await apiClient.get<EpisodesResponse>('/api/episodes', {
    params: { page, limit: PER_PAGE },
  })
  return res.data
}

export function useEpisodes(page: number) {
  return useQuery<EpisodesResponse, Error>({
    queryKey: [...episodeKeys.lists(), page],
    queryFn: () => fetchEpisodes(page),
  })
}

export function useCreateEpisode() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (data: Record<string, string>) => apiClient.post('/api/episodes', data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: episodeKeys.lists() }),
  })
}

export function useUpdateEpisode() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Record<string, string> }) =>
      apiClient.put(`/api/episodes/${id}`, data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: episodeKeys.lists() }),
  })
}

export function useDeleteEpisode() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => apiClient.delete(`/api/episodes/${id}`),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: episodeKeys.lists() }),
  })
}
