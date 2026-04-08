import { Book } from './book.types'
import { UserProfile } from './auth.types'

export type RentalStatus = 'ACTIVE' | 'RETURNED' | 'OVERDUE'

export interface Rental {
  id: string
  userId: string
  bookId: string
  rentedAt: string
  dueDate: string
  returnedAt?: string
  status: RentalStatus
  totalCost?: number
  book: Book
  user?: Pick<UserProfile, 'id' | 'name' | 'email'>
}

export interface CreateRentalPayload {
  bookId: string
  rentalDays: number
}

export interface RentalQuery {
  status?: RentalStatus
  userId?: string
  page?: number
  limit?: number
}

export interface DashboardStats {
  totalBooks: number
  totalUsers: number
  activeRentals: number
  overdueRentals: number
}
