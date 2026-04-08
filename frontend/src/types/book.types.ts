export interface Category {
  id: string
  name: string
  description?: string
  _count?: { books: number }
}

export interface Book {
  id: string
  title: string
  author: string
  isbn?: string
  description?: string
  coverImage?: string
  totalCopies: number
  availableCopies: number
  rentalPricePerDay: number
  categoryId: string
  category: Category
  createdAt: string
  updatedAt: string
}

export interface BookQuery {
  title?: string
  author?: string
  categoryId?: string
  page?: number
  limit?: number
}

export interface CreateBookPayload {
  title: string
  author: string
  isbn?: string
  description?: string
  coverImage?: string
  totalCopies?: number
  rentalPricePerDay: number
  categoryId: string
}

export interface UpdateBookPayload extends Partial<CreateBookPayload> {}
