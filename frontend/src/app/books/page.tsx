'use client'

import { Suspense } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import { BookGrid } from '@/components/books/BookGrid'
import { BookSearch } from '@/components/books/BookSearch'
import { BookFilters } from '@/components/books/BookFilters'
import { Pagination } from '@/components/shared/Pagination'
import { PageLoader } from '@/components/shared/LoadingSpinner'
import { ErrorAlert } from '@/components/shared/ErrorAlert'
import { useBooks } from '@/hooks/useBooks'

function BooksContent() {
  const searchParams = useSearchParams()
  const router = useRouter()

  const query = {
    title: searchParams.get('title') || undefined,
    categoryId: searchParams.get('categoryId') || undefined,
    page: Number(searchParams.get('page')) || 1,
    limit: 12,
  }

  const { data, isLoading, error } = useBooks(query)

  if (isLoading) return <PageLoader />
  if (error) return <ErrorAlert error={error as any} />

  const handlePageChange = (page: number) => {
    const params = new URLSearchParams(searchParams.toString())
    params.set('page', String(page))
    router.push(`/books?${params.toString()}`)
  }

  return (
    <div className="space-y-6">
      <BookGrid books={data?.data || []} />
      <Pagination
        page={query.page}
        totalPages={data?.meta.totalPages || 1}
        onPageChange={handlePageChange}
      />
    </div>
  )
}

export default function BooksPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold mb-4">หนังสือทั้งหมด</h1>
        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="flex-1">
            <Suspense>
              <BookSearch />
            </Suspense>
          </div>
          <Suspense>
            <BookFilters />
          </Suspense>
        </div>
      </div>

      <Suspense fallback={<PageLoader />}>
        <BooksContent />
      </Suspense>
    </div>
  )
}
