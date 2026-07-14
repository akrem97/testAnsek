import axios from 'axios'
import queryClient from './queryClient'
import { authKeys } from '@/admin/hooks/queryKeys'

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: { 'Content-Type': 'application/json' },
  withCredentials: true,
})

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Clear cached user — App.tsx will show <LoginPage /> automatically
      queryClient.setQueryData(authKeys.me(), null)
    }
    return Promise.reject(error)
  }
)

export default apiClient
