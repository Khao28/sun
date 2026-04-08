'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useRentBook } from '@/hooks/useRentals'
import { useAuthStore } from '@/store/authStore'
import { Book } from '@/types/book.types'
import { formatCurrency } from '@/lib/utils'
import { toast } from '@/hooks/useToast'
import { ErrorAlert } from '@/components/shared/ErrorAlert'

interface RentBookDialogProps {
  book: Book
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function RentBookDialog({ book, open, onOpenChange }: RentBookDialogProps) {
  const [days, setDays] = useState(7)
  const { isAuthenticated } = useAuthStore()
  const router = useRouter()
  const rentBook = useRentBook()

  const totalCost = days * book.rentalPricePerDay

  const handleRent = () => {
    if (!isAuthenticated) {
      router.push('/login')
      return
    }

    rentBook.mutate(
      { bookId: book.id, rentalDays: days },
      {
        onSuccess: () => {
          toast({ title: 'เช่าหนังสือสำเร็จ', description: `เช่า "${book.title}" ${days} วัน` })
          onOpenChange(false)
          router.push('/rentals')
        },
      },
    )
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>เช่าหนังสือ</DialogTitle>
          <DialogDescription>{book.title}</DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-2">
          <div className="space-y-2">
            <Label>จำนวนวันที่ต้องการเช่า (1-30 วัน)</Label>
            <Input
              type="number"
              min={1}
              max={30}
              value={days}
              onChange={(e) => setDays(Number(e.target.value))}
            />
          </div>

          <div className="rounded-md bg-muted p-3 text-sm space-y-1">
            <div className="flex justify-between">
              <span>ราคา/วัน</span>
              <span>{formatCurrency(book.rentalPricePerDay)}</span>
            </div>
            <div className="flex justify-between">
              <span>จำนวนวัน</span>
              <span>{days} วัน</span>
            </div>
            <div className="flex justify-between font-semibold border-t pt-1 mt-1">
              <span>ราคารวมโดยประมาณ</span>
              <span className="text-primary">{formatCurrency(totalCost)}</span>
            </div>
          </div>

          {rentBook.error && <ErrorAlert error={rentBook.error as any} />}
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            ยกเลิก
          </Button>
          <Button onClick={handleRent} disabled={rentBook.isPending}>
            {rentBook.isPending ? 'กำลังดำเนินการ...' : 'ยืนยันการเช่า'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
