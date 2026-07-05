import { Badge } from '../ui/Badge'

export type UserStatus = 'active' | 'pending' | 'blocked'

export default function UserStatusBadge({ status }: { status: UserStatus }) {
  const map = {
    active: { label: 'Ativo', variant: 'success' as const },
    pending: { label: 'Pendente', variant: 'warning' as const },
    blocked: { label: 'Bloqueado', variant: 'danger' as const },
  }

  return <Badge variant={map[status].variant}>{map[status].label}</Badge>
}
