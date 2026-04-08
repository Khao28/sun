'use client'

import { useState } from 'react'
import { Rental } from '@/types/rental.types'
import { RentalStatusBadge } from './RentalStatusBadge'
import { ReturnBookDialog } from './ReturnBookDialog'
import { Button } from '@/components/ui/button'
import { formatDate, formatCurrency, getDaysUntilDue } from '@/lib/utils'

interface RentalTableProps {
  rentals: Rental[]
}

export function RentalTable({ rentals }: RentalTableProps) {
  const [selectedRental, setSelectedRental] = useState<Rental | null>(null)

  return (
    <>
      <div className="rounded-md border overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="border-b bg-muted/50">
            <tr>
              <th className="text-left p-4 font-medium">หนังสือ</th>
              <th className="text-left p-4 font-medium">วันที่เช่า</th>
              <th className="text-left p-4 font-medium">กำหนดคืน</th>
              <th className="text-left p-4 font-medium">สถานะ</th>
              <th className="text-left p-4 font-medium">ค่าเช่า</th>
              <th className="text-left p-4 font-medium"></th>
            </tr>
          </thead>
          <tbody>
            {rentals.map((rental) => {
              const daysLeft = getDaysUntilDue(rental.dueDate)

              return (
                <tr key={rental.id} className="border-b last:border-0 hover:bg-muted/30">
                  <td className="p-4">
                    <div>
                      <p className="font-medium line-clamp-1">{rental.book.title}</p>
                      <p className="text-xs text-muted-foreground">{rental.book.author}</p>
                    </div>
                  </td>
                  <td className="p-4 text-muted-foreground">{formatDate(rental.rentedAt)}</td>
                  <td className="p-4">
                    <div>
                      <p>{formatDate(rental.dueDate)}</p>
                      {rental.status === 'ACTIVE' && (
                        <p className={`text-xs ${daysLeft <= 2 ? 'text-red-500' : 'text-muted-foreground'}`}>
                          {daysLeft > 0 ? `อีก ${daysLeft} วัน` : 'เกินกำหนดแล้ว'}
                        </p>
                      )}
                    </div>
                  </td>
                  <td className="p-4">
                    <RentalStatusBadge status={rental.status} />
                  </td>
                  <td className="p-4">
                    {rental.totalCost ? formatCurrency(rental.totalCost) : '-'}
                  </td>
                  <td className="p-4">
                    {rental.status === 'ACTIVE' && (
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => setSelectedRental(rental)}
                      >
                        คืนหนังสือ
                      </Button>
                    )}
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      {selectedRental && (
        <ReturnBookDialog
          rental={selectedRental}
          open={!!selectedRental}
          onOpenChange={(open) => !open && setSelectedRental(null)}
        />
      )}
    </>
  )
}
