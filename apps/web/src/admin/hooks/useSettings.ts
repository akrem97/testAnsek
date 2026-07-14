import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import apiClient from '@/admin/lib/axios'
import { settingsKeys } from './queryKeys'

export interface SocialLink {
  platform: string
  label: string
  icon: string
  url: string
}

interface SettingsData {
  socialLinks: SocialLink[]
}

const fetchSettings = async (): Promise<SettingsData> => {
  const res = await apiClient.get<{ data: SettingsData }>('/api/settings')
  return res.data.data
}

export function useSettings() {
  return useQuery<SettingsData, Error>({
    queryKey: settingsKeys.list(),
    queryFn: fetchSettings,
    retry: false,
    staleTime: 1000 * 60 * 5,
  })
}

export function useUpdateSettings() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (settings: SettingsData) => apiClient.put('/api/settings', settings),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: settingsKeys.list() })
    },
  })
}
