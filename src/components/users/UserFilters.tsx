export default function UserFilters() {
  return (
    <aside className="card filters-card">
      <div className="card-header">
        <h2>Filtros</h2>
        <p>Refine por nome, escola, perfil e status.</p>
      </div>

      <div className="filters-form">
        <label>
          Nome/e-mail
          <input placeholder="Buscar..." />
        </label>
        <label>
          Escola
          <select defaultValue="">
            <option value="">Todas</option>
            <option>EMEF Centro</option>
            <option>EMEF Norte</option>
          </select>
        </label>
        <label>
          Perfil
          <select defaultValue="">
            <option value="">Todos</option>
            <option>Gestor</option>
            <option>Secretaria</option>
            <option>Professor</option>
          </select>
        </label>
        <label>
          Status
          <select defaultValue="">
            <option value="">Todos</option>
            <option>Ativo</option>
            <option>Pendente</option>
            <option>Bloqueado</option>
          </select>
        </label>
      </div>
    </aside>
  )
}
