'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuthStore } from '@/store/authStore'
import { useMyRentals } from '@/hooks/useRentals'
import { RentalTable } from '@/components/rentals/RentalTable'
import { PageLoader } from '@/components/shared/LoadingSpinner'
import { EmptyState } from '@/components/shared/EmptyState'
import { ErrorAlert } from '@/components/shared/ErrorAlert'

export default function RentalsPage() {
  const { isAuthenticated } = useAuthStore()
  const router = useRouter()
  const { data, isLoading, error } = useMyRentals()

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login')
    }
  }, [isAuthenticated, router])

  if (isLoading) return <PageLoader />

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6">ประวัติการเช่าของฉัน</h1>

      {error && <ErrorAlert error={error as any} />}

      {data?.data.length === 0 ? (
        <EmptyState
          title="ยังไม่มีประวัติการเช่า"
          description="เริ่มต้นเช่าหนังสือได้เลย"
        />
      ) : (
        <RentalTable rentals={data?.data || []} />
      )}
    </div>
  )
}
