import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { api } from '@/lib/api'
import { Book, BookQuery, CreateBookPayload, UpdateBookPayload } from '@/types/book.types'
import { PaginatedData } from '@/types/api.types'

export const bookKeys = {
  all: ['books'] as const,
  lists: () => [...bookKeys.all, 'list'] as const,
  list: (query: BookQuery) => [...bookKeys.lists(), query] as const,
  detail: (id: string) => [...bookKeys.all, 'detail', id] as const,
}

export function useBooks(query: BookQuery = {}) {
  return useQuery({
    queryKey: bookKeys.list(query),
    queryFn: () => api.get<PaginatedData<Book>>('/books', query),
  })
}

export function useBook(id: string) {
  return useQuery({
    queryKey: bookKeys.detail(id),
    queryFn: () => api.get<Book>(`/books/${id}`),
    enabled: !!id,
  })
}

export function useCreateBook() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (payload: CreateBookPayload) => api.post<Book>('/books', payload),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: bookKeys.lists() }),
  })
}

export function useUpdateBook() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, ...payload }: UpdateBookPayload & { id: string }) =>
      api.patch<Book>(`/books/${id}`, payload),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: bookKeys.lists() })
      queryClient.invalidateQueries({ queryKey: bookKeys.detail(id) })
    },
  })
}

export function useDeleteBook() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: string) => api.delete<{ message: string }>(`/books/${id}`),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: bookKeys.lists() }),
  })
}
