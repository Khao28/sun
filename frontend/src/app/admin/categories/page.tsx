'use client'

import { useState } from 'react'
import { Plus, Pencil, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { CategoryForm } from '@/components/admin/CategoryForm'
import { PageLoader } from '@/components/shared/LoadingSpinner'
import { ErrorAlert } from '@/components/shared/ErrorAlert'
import { useCategories, useCreateCategory, useUpdateCategory, useDeleteCategory } from '@/hooks/useCategories'
import { Category } from '@/types/book.types'
import { toast } from '@/hooks/useToast'

export default function AdminCategoriesPage() {
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editingCategory, setEditingCategory] = useState<Category | null>(null)

  const { data: categories, isLoading, error } = useCategories()
  const createCategory = useCreateCategory()
  const updateCategory = useUpdateCategory()
  const deleteCategory = useDeleteCategory()

  const handleSubmit = (formData: any) => {
    if (editingCategory) {
      updateCategory.mutate(
        { id: editingCategory.id, ...formData },
        {
          onSuccess: () => {
            toast({ title: 'แก้ไขหมวดหมู่สำเร็จ' })
            setDialogOpen(false)
            setEditingCategory(null)
          },
        },
      )
    } else {
      createCategory.mutate(formData, {
        onSuccess: () => {
          toast({ title: 'เพิ่มหมวดหมู่สำเร็จ' })
          setDialogOpen(false)
        },
      })
    }
  }

  const handleDelete = (id: string) => {
    if (!confirm('ต้องการลบหมวดหมู่นี้หรือไม่?')) return
    deleteCategory.mutate(id, {
      onSuccess: () => toast({ title: 'ลบหมวดหมู่สำเร็จ' }),
    })
  }

  if (isLoading) return <PageLoader />
  if (error) return <ErrorAlert error={error as any} />

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">จัดการหมวดหมู่</h1>
        <Button onClick={() => { setEditingCategory(null); setDialogOpen(true) }}>
          <Plus className="mr-2 h-4 w-4" />
          เพิ่มหมวดหมู่
        </Button>
      </div>

      <div className="rounded-md border overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="border-b bg-muted/50">
            <tr>
              <th className="text-left p-4 font-medium">ชื่อหมวดหมู่</th>
              <th className="text-left p-4 font-medium">คำอธิบาย</th>
              <th className="text-left p-4 font-medium">จำนวนหนังสือ</th>
              <th className="text-left p-4 font-medium"></th>
            </tr>
          </thead>
          <tbody>
            {categories?.map((cat) => (
              <tr key={cat.id} className="border-b last:border-0 hover:bg-muted/30">
                <td className="p-4 font-medium">{cat.name}</td>
                <td className="p-4 text-muted-foreground">{cat.description || '-'}</td>
                <td className="p-4">{cat._count?.books || 0} เล่ม</td>
                <td className="p-4">
                  <div className="flex gap-2">
                    <Button
                      size="icon"
                      variant="ghost"
                      onClick={() => { setEditingCategory(cat); setDialogOpen(true) }}
                    >
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <Button
                      size="icon"
                      variant="ghost"
                      className="text-destructive"
                      onClick={() => handleDelete(cat.id)}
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

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{editingCategory ? 'แก้ไขหมวดหมู่' : 'เพิ่มหมวดหมู่ใหม่'}</DialogTitle>
          </DialogHeader>
          <CategoryForm
            defaultValues={editingCategory || undefined}
            onSubmit={handleSubmit}
            isLoading={createCategory.isPending || updateCategory.isPending}
            error={createCategory.error || updateCategory.error}
          />
        </DialogContent>
      </Dialog>
    </div>
  )
}
