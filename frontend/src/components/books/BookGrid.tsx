import { Book } from '@/types/book.types'
import { BookCard } from './BookCard'
import { EmptyState } from '@/components/shared/EmptyState'

interface BookGridProps {
  books: Book[]
}

export function BookGrid({ books }: BookGridProps) {
  if (books.length === 0) {
    return <EmptyState title="ไม่พบหนังสือ" description="ลองเปลี่ยนคำค้นหาหรือตัวกรอง" />
  }

  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
      {books.map((book) => (
        <BookCard key={book.id} book={book} />
      ))}
    </div>
  )
}
