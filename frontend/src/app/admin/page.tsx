'use client'

import { DashboardStats } from '@/components/admin/DashboardStats'
import { PageLoader } from '@/components/shared/LoadingSpinner'
import { ErrorAlert } from '@/components/shared/ErrorAlert'
import { useDashboardStats } from '@/hooks/useRentals'

export default function AdminDashboardPage() {
  const { data: stats, isLoading, error } = useDashboardStats()

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Dashboard</h1>

      {isLoading && <PageLoader />}
      {error && <ErrorAlert error={error as any} />}
      {stats && <DashboardStats stats={stats} />}
    </div>
  )
}
