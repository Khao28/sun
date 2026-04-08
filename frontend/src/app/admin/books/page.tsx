'use client'

import { useState } from 'react'
import { Plus, Pencil, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { BookForm } from '@/components/admin/BookForm'
import { Pagination } from '@/components/shared/Pagination'
import { PageLoader } from '@/components/shared/LoadingSpinner'
import { ErrorAlert } from '@/components/shared/ErrorAlert'
import { useBooks, useCreateBook, useUpdateBook, useDeleteBook } from '@/hooks/useBooks'
import { Book } from '@/types/book.types'
import { formatCurrency } from '@/lib/utils'
import { toast } from '@/hooks/useToast'

export default function AdminBooksPage() {
  const [page, setPage] = useState(1)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editingBook, setEditingBook] = useState<Book | null>(null)

  const { data, isLoading, error } = useBooks({ page, limit: 10 })
  const createBook = useCreateBook()
  const updateBook = useUpdateBook()
  const deleteBook = useDeleteBook()

  const handleSubmit = (formData: any) => {
    if (editingBook) {
      updateBook.mutate(
        { id: editingBook.id, ...formData },
        {
          onSuccess: () => {
            toast({ title: 'แก้ไขหนังสือสำเร็จ' })
            setDialogOpen(false)
            setEditingBook(null)
          },
        },
      )
    } else {
      createBook.mutate(formData, {
        onSuccess: () => {
          toast({ title: 'เพิ่มหนังสือสำเร็จ' })
          setDialogOpen(false)
        },
      })
    }
  }

  const handleDelete = (id: string) => {
    if (!confirm('ต้องการลบหนังสือนี้หรือไม่?')) return
    deleteBook.mutate(id, {
      onSuccess: () => toast({ title: 'ลบหนังสือสำเร็จ' }),
    })
  }

  if (isLoading) return <PageLoader />
  if (error) return <ErrorAlert error={error as any} />

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">จัดการหนังสือ</h1>
        <Button onClick={() => { setEditingBook(null); setDialogOpen(true) }}>
          <Plus className="mr-2 h-4 w-4" />
          เพิ่มหนังสือ
        </Button>
      </div>

      <div className="rounded-md border overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="border-b bg-muted/50">
            <tr>
              <th className="text-left p-4 font-medium">ชื่อหนังสือ</th>
              <th className="text-left p-4 font-medium">ผู้แต่ง</th>
              <th className="text-left p-4 font-medium">หมวดหมู่</th>
              <th className="text-left p-4 font-medium">ราคา/วัน</th>
              <th className="text-left p-4 font-medium">จำนวน</th>
              <th className="text-left p-4 font-medium"></th>
            </tr>
          </thead>
          <tbody>
            {data?.data.map((book) => (
              <tr key={book.id} className="border-b last:border-0 hover:bg-muted/30">
                <td className="p-4 font-medium">{book.title}</td>
                <td className="p-4 text-muted-foreground">{book.author}</td>
                <td className="p-4">
                  <Badge variant="secondary">{book.category.name}</Badge>
                </td>
                <td className="p-4">{formatCurrency(book.rentalPricePerDay)}</td>
                <td className="p-4">
                  <span className={book.availableCopies > 0 ? 'text-green-600' : 'text-red-500'}>
                    {book.availableCopies}/{book.totalCopies}
                  </span>
                </td>
                <td className="p-4">
                  <div className="flex gap-2">
                    <Button
                      size="icon"
                      variant="ghost"
                      onClick={() => { setEditingBook(book); setDialogOpen(true) }}
                    >
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <Button
                      size="icon"
                      variant="ghost"
                      className="text-destructive"
                      onClick={() => handleDelete(book.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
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

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>{editingBook ? 'แก้ไขหนังสือ' : 'เพิ่มหนังสือใหม่'}</DialogTitle>
          </DialogHeader>
          <BookForm
            defaultValues={editingBook || undefined}
            onSubmit={handleSubmit}
            isLoading={createBook.isPending || updateBook.isPending}
            error={createBook.error || updateBook.error}
          />
        </DialogContent>
      </Dialog>
    </div>
  )
}
