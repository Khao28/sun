'use client'

import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { api } from '@/lib/api'
import { UserProfile } from '@/types/auth.types'
import { PaginatedData } from '@/types/api.types'
import { Badge } from '@/components/ui/badge'
import { Pagination } from '@/components/shared/Pagination'
import { PageLoader } from '@/components/shared/LoadingSpinner'
import { ErrorAlert } from '@/components/shared/ErrorAlert'
import { formatDate } from '@/lib/utils'

export default function AdminUsersPage() {
  const [page, setPage] = useState(1)

  const { data, isLoading, error } = useQuery({
    queryKey: ['admin', 'users', page],
    queryFn: () => api.get<PaginatedData<UserProfile>>('/users', { page, limit: 15 }),
  })

  if (isLoading) return <PageLoader />
  if (error) return <ErrorAlert error={error as any} />

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">จัดการผู้ใช้งาน</h1>

      <div className="rounded-md border overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="border-b bg-muted/50">
            <tr>
              <th className="text-left p-4 font-medium">ชื่อ</th>
              <th className="text-left p-4 font-medium">อีเมล</th>
              <th className="text-left p-4 font-medium">เบอร์โทร</th>
              <th className="text-left p-4 font-medium">บทบาท</th>
              <th className="text-left p-4 font-medium">สมัครเมื่อ</th>
            </tr>
          </thead>
          <tbody>
            {data?.data.map((user) => (
              <tr key={user.id} className="border-b last:border-0 hover:bg-muted/30">
                <td className="p-4 font-medium">{user.name}</td>
                <td className="p-4 text-muted-foreground">{user.email}</td>
                <td className="p-4">{user.phone || '-'}</td>
                <td className="p-4">
                  <Badge variant={user.role === 'ADMIN' ? 'default' : 'secondary'}>
                    {user.role === 'ADMIN' ? 'ผู้ดูแล' : 'ผู้ใช้งาน'}
                  </Badge>
                </td>
                <td className="p-4 text-muted-foreground">{formatDate(user.createdAt)}</td>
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
