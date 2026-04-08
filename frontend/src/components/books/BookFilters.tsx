'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { useCategories } from '@/hooks/useCategories'

export function BookFilters() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { data: categories } = useCategories()

  const handleCategoryChange = (value: string) => {
    const params = new URLSearchParams(searchParams.toString())
    if (value === 'all') {
      params.delete('categoryId')
    } else {
      params.set('categoryId', value)
    }
    params.delete('page')
    router.push(`/books?${params.toString()}`)
  }

  return (
    <Select
      value={searchParams.get('categoryId') || 'all'}
      onValueChange={handleCategoryChange}
    >
      <SelectTrigger className="w-[180px]">
        <SelectValue placeholder="หมวดหมู่ทั้งหมด" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="all">หมวดหมู่ทั้งหมด</SelectItem>
        {categories?.map((cat) => (
          <SelectItem key={cat.id} value={cat.id}>
            {cat.name}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
