import { ShieldCheck, Users, School, LayoutDashboard } from 'lucide-react'

const items = [
  { label: 'Dashboard', icon: LayoutDashboard, active: true },
  { label: 'Usuários', icon: Users },
  { label: 'Escolas', icon: School },
  { label: 'Permissões', icon: ShieldCheck },
]

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="sidebar-mark">A</div>
        <div>
          <strong>Admin</strong>
          <p>Painel de gestão</p>
        </div>
      </div>

      <nav className="sidebar-nav">
        {items.map((item) => {
          const Icon = item.icon
          return (
            <a key={item.label} href="#" className={item.active ? 'sidebar-link active' : 'sidebar-link'}>
              <Icon size={18} />
              <span>{item.label}</span>
            </a>
          )
        })}
      </nav>
    </aside>
  )
}
