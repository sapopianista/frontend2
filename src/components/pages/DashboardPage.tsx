import AdminLayout from '../layout/AdminLayout'
import ApproveUserDrawer from '../users/ApproveUserDrawer'
import UserFilters from '../users/UserFilters'
import UserStatsCards from '../users/UserStatsCards'
import UsersTable, { type User } from '../users/UsersTable'

const users: User[] = [
  {
    id: '1',
    name: 'Ana Souza',
    email: 'ana.souza@exemplo.com',
    school: 'EMEF Centro',
    role: 'Gestor',
    status: 'pending',
    lastAccess: 'Hoje, 08:42',
  },
  {
    id: '2',
    name: 'Carlos Lima',
    email: 'carlos.lima@exemplo.com',
    school: 'EMEF Norte',
    role: 'Secretaria',
    status: 'active',
    lastAccess: 'Ontem, 17:10',
  },
]

export default function DashboardPage() {
  return (
    <AdminLayout>
      <div className="dashboard-layout">
        <div className="dashboard-main">
          <header className="page-header">
            <h1>Gestão de usuários</h1>
            <p>Aprovação, permissões e acompanhamento dos acessos da rede.</p>
          </header>

          <UserStatsCards />
          <UsersTable users={users} />
        </div>

        <UserFilters />
      </div>

      <ApproveUserDrawer
        open={false}
        user={null}
        onClose={() => {}}
        onApprove={() => {}}
      />
    </AdminLayout>
  )
}
