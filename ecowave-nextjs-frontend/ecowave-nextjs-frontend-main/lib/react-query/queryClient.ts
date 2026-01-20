import { QueryClient } from "@tanstack/react-query";

// QueryClient configuration
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // Stale time: 5 minutes (data will be considered fresh for 5 minutes)
      staleTime: 1000 * 60 * 5,
      // Cache time: 10 minutes (data will stay in cache for 10 minutes after being unused)
      gcTime: 1000 * 60 * 10,
      // Retry failed requests 3 times
      retry: 3,
      // Refetch on window focus (useful for keeping data fresh)
      refetchOnWindowFocus: false,
      // Refetch on reconnect
      refetchOnReconnect: true,
    },
    mutations: {
      // Retry failed mutations once
      retry: 1,
    },
  },
});

