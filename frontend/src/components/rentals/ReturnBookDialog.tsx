'use client'

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { useReturnBook } from '@/hooks/useRentals'
import { Rental } from '@/types/rental.types'
import { toast } from '@/hooks/useToast'
import { ErrorAlert } from '@/components/shared/ErrorAlert'

interface ReturnBookDialogProps {
  rental: Rental
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function ReturnBookDialog({ rental, open, onOpenChange }: ReturnBookDialogProps) {
  const returnBook = useReturnBook()

  const handleReturn = () => {
    returnBook.mutate(rental.id, {
      onSuccess: () => {
        toast({ title: 'คืนหนังสือสำเร็จ', description: `คืน "${rental.book.title}" แล้ว` })
        onOpenChange(false)
      },
    })
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>ยืนยันการคืนหนังสือ</DialogTitle>
          <DialogDescription>
            ต้องการคืน &ldquo;{rental.book.title}&rdquo; ใช่หรือไม่?
          </DialogDescription>
        </DialogHeader>

        {returnBook.error && <ErrorAlert error={returnBook.error as any} />}

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            ยกเลิก
          </Button>
          <Button onClick={handleReturn} disabled={returnBook.isPending}>
            {returnBook.isPending ? 'กำลังดำเนินการ...' : 'ยืนยันคืนหนังสือ'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
