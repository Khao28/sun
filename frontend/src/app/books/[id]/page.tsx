'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { BookOpen, ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { RentBookDialog } from '@/components/books/RentBookDialog'
import { PageLoader } from '@/components/shared/LoadingSpinner'
import { ErrorAlert } from '@/components/shared/ErrorAlert'
import { useBook } from '@/hooks/useBooks'
import { formatCurrency } from '@/lib/utils'

interface BookDetailPageProps {
  params: { id: string }
}

export default function BookDetailPage({ params }: BookDetailPageProps) {
  const [rentDialogOpen, setRentDialogOpen] = useState(false)
  const { data: book, isLoading, error } = useBook(params.id)

  if (isLoading) return <PageLoader />
  if (error) return (
    <div className="container mx-auto px-4 py-8">
      <ErrorAlert error={error as any} />
    </div>
  )
  if (!book) return null

  return (
    <div className="container mx-auto px-4 py-8">
      <Link href="/books" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-6">
        <ArrowLeft className="h-4 w-4" />
        กลับไปหน้ารายการ
      </Link>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
        <div className="relative aspect-[3/4] bg-muted rounded-lg overflow-hidden">
          {book.coverImage ? (
            <Image src={book.coverImage} alt={book.title} fill className="object-cover" />
          ) : (
            <div className="flex h-full items-center justify-center">
              <BookOpen className="h-24 w-24 text-muted-foreground/40" />
            </div>
          )}
        </div>

        <div className="md:col-span-2 space-y-4">
          <div>
            <Badge variant="secondary" className="mb-2">{book.category.name}</Badge>
            <h1 className="text-3xl font-bold">{book.title}</h1>
            <p className="text-lg text-muted-foreground mt-1">โดย {book.author}</p>
            {book.isbn && <p className="text-sm text-muted-foreground">ISBN: {book.isbn}</p>}
          </div>

          {book.description && (
            <p className="text-muted-foreground leading-relaxed">{book.description}</p>
          )}

          <div className="rounded-lg border p-4 space-y-3">
            <div className="flex justify-between items-center">
              <span className="font-medium">ราคาเช่า</span>
              <span className="text-2xl font-bold text-primary">
                {formatCurrency(book.rentalPricePerDay)}/วัน
              </span>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="text-muted-foreground">จำนวนที่ว่าง</span>
              <span className={book.availableCopies > 0 ? 'text-green-600 font-medium' : 'text-red-500 font-medium'}>
                {book.availableCopies > 0 ? `${book.availableCopies} เล่ม` : 'ไม่ว่าง'}
              </span>
            </div>
          </div>

          <Button
            size="lg"
            className="w-full"
            disabled={book.availableCopies <= 0}
            onClick={() => setRentDialogOpen(true)}
          >
            {book.availableCopies > 0 ? 'เช่าหนังสือเล่มนี้' : 'หนังสือไม่ว่าง'}
          </Button>
        </div>
      </div>

      <RentBookDialog
        book={book}
        open={rentDialogOpen}
        onOpenChange={setRentDialogOpen}
      />
    </div>
  )
}
