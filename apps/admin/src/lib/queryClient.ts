import { QueryClient } from '@tanstack/react-query'

const staleTime = Number(import.meta.env.VITE_QUERY_STALE_TIME ?? 300000)
const maxRetry = Number(import.meta.env.VITE_QUERY_RETRY ?? 2)

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime,
      retry: (failureCount, error: unknown) => {
        const status = (error as { response?: { status?: number } })?.response?.status
        // Don't retry on 4xx errors
        if (status && status >= 400 && status < 500) return false
        return failureCount < maxRetry
      },
      refetchOnWindowFocus: false,
    },
    mutations: {
      retry: false,
    },
  },
})

export default queryClient
