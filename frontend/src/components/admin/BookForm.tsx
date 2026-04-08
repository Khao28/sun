'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { useCategories } from '@/hooks/useCategories'
import { Book } from '@/types/book.types'
import { ErrorAlert } from '@/components/shared/ErrorAlert'

const bookSchema = z.object({
  title: z.string().min(1, 'กรุณากรอกชื่อหนังสือ'),
  author: z.string().min(1, 'กรุณากรอกชื่อผู้แต่ง'),
  isbn: z.string().optional(),
  description: z.string().optional(),
  coverImage: z.string().url('URL ไม่ถูกต้อง').optional().or(z.literal('')),
  totalCopies: z.coerce.number().min(1, 'ต้องมีอย่างน้อย 1 เล่ม'),
  rentalPricePerDay: z.coerce.number().positive('ราคาต้องมากกว่า 0'),
  categoryId: z.string().min(1, 'กรุณาเลือกหมวดหมู่'),
})

type BookFormData = z.infer<typeof bookSchema>

interface BookFormProps {
  defaultValues?: Partial<Book>
  onSubmit: (data: BookFormData) => void
  isLoading: boolean
  error: any
}

export function BookForm({ defaultValues, onSubmit, isLoading, error }: BookFormProps) {
  const { data: categories } = useCategories()

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<BookFormData>({
    resolver: zodResolver(bookSchema),
    defaultValues: {
      title: defaultValues?.title || '',
      author: defaultValues?.author || '',
      isbn: defaultValues?.isbn || '',
      description: defaultValues?.description || '',
      coverImage: defaultValues?.coverImage || '',
      totalCopies: defaultValues?.totalCopies || 1,
      rentalPricePerDay: defaultValues?.rentalPricePerDay || 0,
      categoryId: defaultValues?.categoryId || '',
    },
  })

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="space-y-1">
          <Label>ชื่อหนังสือ *</Label>
          <Input {...register('title')} />
          {errors.title && <p className="text-xs text-red-500">{errors.title.message}</p>}
        </div>

        <div className="space-y-1">
          <Label>ผู้แต่ง *</Label>
          <Input {...register('author')} />
          {errors.author && <p className="text-xs text-red-500">{errors.author.message}</p>}
        </div>

        <div className="space-y-1">
          <Label>ISBN</Label>
          <Input {...register('isbn')} />
        </div>

        <div className="space-y-1">
          <Label>หมวดหมู่ *</Label>
          <Select
            value={watch('categoryId')}
            onValueChange={(val) => setValue('categoryId', val)}
          >
            <SelectTrigger>
              <SelectValue placeholder="เลือกหมวดหมู่" />
            </SelectTrigger>
            <SelectContent>
              {categories?.map((cat) => (
                <SelectItem key={cat.id} value={cat.id}>
                  {cat.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.categoryId && <p className="text-xs text-red-500">{errors.categoryId.message}</p>}
        </div>

        <div className="space-y-1">
          <Label>จำนวนเล่ม *</Label>
          <Input type="number" min={1} {...register('totalCopies')} />
          {errors.totalCopies && <p className="text-xs text-red-500">{errors.totalCopies.message}</p>}
        </div>

        <div className="space-y-1">
          <Label>ราคาเช่า/วัน (บาท) *</Label>
          <Input type="number" step="0.01" min={0} {...register('rentalPricePerDay')} />
          {errors.rentalPricePerDay && <p className="text-xs text-red-500">{errors.rentalPricePerDay.message}</p>}
        </div>

        <div className="space-y-1 sm:col-span-2">
          <Label>URL รูปปก</Label>
          <Input placeholder="https://..." {...register('coverImage')} />
          {errors.coverImage && <p className="text-xs text-red-500">{errors.coverImage.message}</p>}
        </div>

        <div className="space-y-1 sm:col-span-2">
          <Label>คำอธิบาย</Label>
          <textarea
            {...register('description')}
            rows={3}
            className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 resize-none"
          />
        </div>
      </div>

      {error && <ErrorAlert error={error} />}

      <Button type="submit" disabled={isLoading} className="w-full">
        {isLoading ? 'กำลังบันทึก...' : 'บันทึก'}
      </Button>
    </form>
  )
}
