import { QueryClient } from '@tanstack/react-query'

// Centralised TanStack Query configuration. Sensible defaults so data
// is cached and not refetched too aggressively.
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60, // 1 minute before data is considered stale
      gcTime: 1000 * 60 * 5, // keep unused data in cache for 5 minutes
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
})
