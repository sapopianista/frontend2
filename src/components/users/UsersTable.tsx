import UserActionsMenu from './UserActionsMenu'
import UserStatusBadge, { type UserStatus } from './UserStatusBadge'

export type User = {
  id: string
  name: string
  email: string
  school: string
  role: string
  status: UserStatus
  lastAccess: string
}

export default function UsersTable({ users }: { users: User[] }) {
  return (
    <section className="card">
      <div className="card-header">
        <h2>Usuários</h2>
        <p>Visão geral dos cadastros e acessos recentes.</p>
      </div>

      <div className="table-wrap">
        <table className="users-table">
          <thead>
            <tr>
              <th>Nome</th>
              <th>Escola</th>
              <th>Perfil</th>
              <th>Status</th>
              <th>Último acesso</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id}>
                <td>
                  <strong>{user.name}</strong>
                  <span>{user.email}</span>
                </td>
                <td>{user.school}</td>
                <td>{user.role}</td>
                <td><UserStatusBadge status={user.status} /></td>
                <td>{user.lastAccess}</td>
                <td><UserActionsMenu /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
