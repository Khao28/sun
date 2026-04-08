import { BookOpen, Users, ClipboardList, AlertTriangle } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { DashboardStats as Stats } from '@/types/rental.types'

interface DashboardStatsProps {
  stats: Stats
}

export function DashboardStats({ stats }: DashboardStatsProps) {
  const items = [
    { label: 'หนังสือทั้งหมด', value: stats.totalBooks, icon: BookOpen, color: 'text-blue-600' },
    { label: 'ผู้ใช้งาน', value: stats.totalUsers, icon: Users, color: 'text-green-600' },
    { label: 'กำลังเช่า', value: stats.activeRentals, icon: ClipboardList, color: 'text-purple-600' },
    { label: 'เกินกำหนด', value: stats.overdueRentals, icon: AlertTriangle, color: 'text-red-600' },
  ]

  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {items.map(({ label, value, icon: Icon, color }) => (
        <Card key={label}>
          <CardContent className="flex items-center gap-4 p-6">
            <div className={`${color}`}>
              <Icon className="h-8 w-8" />
            </div>
            <div>
              <p className="text-2xl font-bold">{value}</p>
              <p className="text-sm text-muted-foreground">{label}</p>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
