import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { api } from '@/lib/api'
import { Rental, CreateRentalPayload, RentalQuery, DashboardStats } from '@/types/rental.types'
import { PaginatedData } from '@/types/api.types'

export const rentalKeys = {
  all: ['rentals'] as const,
  my: (query?: RentalQuery) => [...rentalKeys.all, 'my', query] as const,
  admin: (query?: RentalQuery) => [...rentalKeys.all, 'admin', query] as const,
  stats: () => [...rentalKeys.all, 'stats'] as const,
  detail: (id: string) => [...rentalKeys.all, 'detail', id] as const,
}

export function useMyRentals(query: RentalQuery = {}) {
  return useQuery({
    queryKey: rentalKeys.my(query),
    queryFn: () => api.get<PaginatedData<Rental>>('/rentals/my', query),
  })
}

export function useAllRentals(query: RentalQuery = {}) {
  return useQuery({
    queryKey: rentalKeys.admin(query),
    queryFn: () => api.get<PaginatedData<Rental>>('/rentals', query),
  })
}

export function useDashboardStats() {
  return useQuery({
    queryKey: rentalKeys.stats(),
    queryFn: () => api.get<DashboardStats>('/rentals/stats'),
  })
}

export function useRentBook() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (payload: CreateRentalPayload) => api.post<Rental>('/rentals', payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: rentalKeys.all })
      queryClient.invalidateQueries({ queryKey: ['books'] })
    },
  })
}

export function useReturnBook() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (rentalId: string) => api.patch<Rental>(`/rentals/${rentalId}/return`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: rentalKeys.all })
      queryClient.invalidateQueries({ queryKey: ['books'] })
    },
  })
}
