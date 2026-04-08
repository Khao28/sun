export interface ApiResponse<T> {
  data: T
  statusCode: number
  timestamp: string
}

export interface PaginatedData<T> {
  data: T[]
  meta: {
    total: number
    page: number
    limit: number
    totalPages: number
  }
}

export interface ApiError {
  statusCode: number
  message: string | string[]
  path: string
  timestamp: string
}
