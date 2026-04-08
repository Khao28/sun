'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Category } from '@/types/book.types'
import { ErrorAlert } from '@/components/shared/ErrorAlert'

const categorySchema = z.object({
  name: z.string().min(1, 'กรุณากรอกชื่อหมวดหมู่'),
  description: z.string().optional(),
})

type CategoryFormData = z.infer<typeof categorySchema>

interface CategoryFormProps {
  defaultValues?: Partial<Category>
  onSubmit: (data: CategoryFormData) => void
  isLoading: boolean
  error: any
}

export function CategoryForm({ defaultValues, onSubmit, isLoading, error }: CategoryFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CategoryFormData>({
    resolver: zodResolver(categorySchema),
    defaultValues: {
      name: defaultValues?.name || '',
      description: defaultValues?.description || '',
    },
  })

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="space-y-1">
        <Label>ชื่อหมวดหมู่ *</Label>
        <Input {...register('name')} />
        {errors.name && <p className="text-xs text-red-500">{errors.name.message}</p>}
      </div>

      <div className="space-y-1">
        <Label>คำอธิบาย</Label>
        <Input {...register('description')} />
      </div>

      {error && <ErrorAlert error={error} />}

      <Button type="submit" disabled={isLoading} className="w-full">
        {isLoading ? 'กำลังบันทึก...' : 'บันทึก'}
      </Button>
    </form>
  )
}
