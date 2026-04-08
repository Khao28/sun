import Link from 'next/link'
import Image from 'next/image'
import { BookOpen } from 'lucide-react'
import { Card, CardContent, CardFooter } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Book } from '@/types/book.types'
import { formatCurrency } from '@/lib/utils'

interface BookCardProps {
  book: Book
}

export function BookCard({ book }: BookCardProps) {
  return (
    <Card className="flex flex-col overflow-hidden hover:shadow-md transition-shadow">
      <div className="relative aspect-[3/4] bg-muted">
        {book.coverImage ? (
          <Image
            src={book.coverImage}
            alt={book.title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        ) : (
          <div className="flex h-full items-center justify-center">
            <BookOpen className="h-16 w-16 text-muted-foreground/40" />
          </div>
        )}
      </div>

      <CardContent className="flex flex-col flex-1 p-4 gap-2">
        <Badge variant="secondary" className="w-fit text-xs">
          {book.category.name}
        </Badge>
        <h3 className="font-semibold line-clamp-2 text-sm leading-tight">{book.title}</h3>
        <p className="text-xs text-muted-foreground">{book.author}</p>
        <p className="text-primary font-semibold text-sm mt-auto">
          {formatCurrency(book.rentalPricePerDay)}/วัน
        </p>
      </CardContent>

      <CardFooter className="p-4 pt-0 flex items-center justify-between">
        <span className={`text-xs ${book.availableCopies > 0 ? 'text-green-600' : 'text-red-500'}`}>
          {book.availableCopies > 0 ? `ว่าง ${book.availableCopies} เล่ม` : 'ไม่ว่าง'}
        </span>
        <Link href={`/books/${book.id}`}>
          <Button size="sm" variant={book.availableCopies > 0 ? 'default' : 'outline'}>
            ดูรายละเอียด
          </Button>
        </Link>
      </CardFooter>
    </Card>
  )
}
