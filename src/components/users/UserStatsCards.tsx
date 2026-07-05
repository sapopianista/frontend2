import StatCard from '../ui/StatCard'

export default function UserStatsCards() {
  return (
    <section className="stats-grid">
      <StatCard label="Usuários ativos" value="248" description="+12 na semana" accent="green" />
      <StatCard label="Aguardando aprovação" value="19" description="Requer revisão" accent="amber" />
      <StatCard label="Gestores cadastrados" value="34" description="Perfis administrativos" accent="blue" />
      <StatCard label="Escolas cadastradas" value="27" description="Rede municipal" accent="violet" />
    </section>
  )
}
