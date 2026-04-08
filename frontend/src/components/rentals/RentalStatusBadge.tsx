import { Badge } from '@/components/ui/badge'
import { RentalStatus } from '@/types/rental.types'

interface RentalStatusBadgeProps {
  status: RentalStatus
}

const statusConfig: Record<RentalStatus, { label: string; variant: 'success' | 'warning' | 'destructive' | 'secondary' }> = {
  ACTIVE: { label: 'กำลังเช่า', variant: 'success' },
  RETURNED: { label: 'คืนแล้ว', variant: 'secondary' },
  OVERDUE: { label: 'เกินกำหนด', variant: 'destructive' },
}

export function RentalStatusBadge({ status }: RentalStatusBadgeProps) {
  const config = statusConfig[status]
  return <Badge variant={config.variant as any}>{config.label}</Badge>
}
