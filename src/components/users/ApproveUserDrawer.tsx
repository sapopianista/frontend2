import { X } from 'lucide-react'
import Button from '../ui/Button'
import type { User } from './UsersTable'

export type ApproveUserPayload = {
  approved: boolean
  notes?: string
}

type ApproveUserDrawerProps = {
  open: boolean
  user: User | null
  onClose: () => void
  onApprove: (data: ApproveUserPayload) => void
}

export default function ApproveUserDrawer({ open, user, onClose, onApprove }: ApproveUserDrawerProps) {
  if (!open || !user) return null

  return (
    <div className="drawer-backdrop" role="presentation" onClick={onClose}>
      <aside className="drawer" role="dialog" aria-modal="true" aria-label="Aprovar usuário" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header">
          <div>
            <h2>Aprovar usuário</h2>
            <p>{user.name}</p>
          </div>
          <button className="icon-button" type="button" onClick={onClose} aria-label="Fechar painel">
            <X size={18} />
          </button>
        </div>

        <div className="drawer-body">
          <p><strong>E-mail:</strong> {user.email}</p>
          <p><strong>Escola:</strong> {user.school}</p>
          <p><strong>Perfil:</strong> {user.role}</p>

          <label>
            Observações
            <textarea rows={4} placeholder="Adicione uma observação para a aprovação" />
          </label>
        </div>

        <div className="drawer-footer">
          <Button variant="secondary" type="button" onClick={onClose}>Cancelar</Button>
          <Button type="button" onClick={() => onApprove({ approved: true })}>Aprovar usuário</Button>
        </div>
      </aside>
    </div>
  )
}
