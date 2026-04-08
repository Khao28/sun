'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { RentalStatusBadge } from '@/components/rentals/RentalStatusBadge'
import { Pagination } from '@/components/shared/Pagination'
import { PageLoader } from '@/components/shared/LoadingSpinner'
import { ErrorAlert } from '@/components/shared/ErrorAlert'
import { useAllRentals, useReturnBook } from '@/hooks/useRentals'
import { RentalStatus } from '@/types/rental.types'
import { formatDate, formatCurrency } from '@/lib/utils'
import { toast } from '@/hooks/useToast'

export default function AdminRentalsPage() {
  const [page, setPage] = useState(1)
  const [status, setStatus] = useState<RentalStatus | undefined>(undefined)

  const { data, isLoading, error } = useAllRentals({ page, limit: 15, status })
  const returnBook = useReturnBook()

  const handleReturn = (rentalId: string, bookTitle: string) => {
    if (!confirm(`ต้องการคืน "${bookTitle}" หรือไม่?`)) return
    returnBook.mutate(rentalId, {
      onSuccess: () => toast({ title: 'คืนหนังสือสำเร็จ' }),
    })
  }

  if (isLoading) return <PageLoader />
  if (error) return <ErrorAlert error={error as any} />

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">จัดการการเช่า</h1>
        <Select
          value={status || 'all'}
          onValueChange={(v) => { setStatus(v === 'all' ? undefined : v as RentalStatus); setPage(1) }}
        >
          <SelectTrigger className="w-[160px]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">ทั้งหมด</SelectItem>
            <SelectItem value="ACTIVE">กำลังเช่า</SelectItem>
            <SelectItem value="RETURNED">คืนแล้ว</SelectItem>
            <SelectItem value="OVERDUE">เกินกำหนด</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="rounded-md border overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="border-b bg-muted/50">
            <tr>
              <th className="text-left p-4 font-medium">หนังสือ</th>
              <th className="text-left p-4 font-medium">ผู้เช่า</th>
              <th className="text-left p-4 font-medium">วันที่เช่า</th>
              <th className="text-left p-4 font-medium">กำหนดคืน</th>
              <th className="text-left p-4 font-medium">สถานะ</th>
              <th className="text-left p-4 font-medium">ค่าเช่า</th>
              <th className="text-left p-4 font-medium"></th>
            </tr>
          </thead>
          <tbody>
            {data?.data.map((rental) => (
              <tr key={rental.id} className="border-b last:border-0 hover:bg-muted/30">
                <td className="p-4">
                  <p className="font-medium line-clamp-1">{rental.book.title}</p>
                </td>
                <td className="p-4">
                  <p>{rental.user?.name}</p>
                  <p className="text-xs text-muted-foreground">{rental.user?.email}</p>
                </td>
                <td className="p-4">{formatDate(rental.rentedAt)}</td>
                <td className="p-4">{formatDate(rental.dueDate)}</td>
                <td className="p-4"><RentalStatusBadge status={rental.status} /></td>
                <td className="p-4">{rental.totalCost ? formatCurrency(rental.totalCost) : '-'}</td>
                <td className="p-4">
                  {(rental.status === 'ACTIVE' || rental.status === 'OVERDUE') && (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleReturn(rental.id, rental.book.title)}
                      disabled={returnBook.isPending}
                    >
                      คืน
                    </Button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Pagination
        page={page}
        totalPages={data?.meta.totalPages || 1}
        onPageChange={setPage}
      />
    </div>
  )
}
