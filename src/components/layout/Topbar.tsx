import { Bell, Search } from 'lucide-react'

export default function Topbar() {
  return (
    <header className="topbar">
      <label className="topbar-search">
        <Search size={16} />
        <input placeholder="Buscar usuário, escola ou perfil" />
      </label>

      <div className="topbar-actions">
        <button className="icon-button" type="button" aria-label="Notificações">
          <Bell size={18} />
        </button>
        <div className="topbar-user">
          <span>Gestor</span>
          <strong>Caraguá</strong>
        </div>
      </div>
    </header>
  )
}
