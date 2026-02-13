
import { useQuery, UseQueryOptions } from '@tanstack/react-query'

interface UseApiQueryOptions<TData, TError = Error> extends Omit<UseQueryOptions<TData, TError>, 'retry'> {
  retry?: number
  retryDelay?: number
}

export function useApiQuery<TData, TError = Error>(
  options: UseApiQueryOptions<TData, TError>
) {
  return useQuery<TData, TError>({
    ...options,
    retry: options.retry ?? 2,
    retryDelay: options.retryDelay ?? 1000,
    staleTime: options.staleTime ?? 60 * 1000,
  })
}
