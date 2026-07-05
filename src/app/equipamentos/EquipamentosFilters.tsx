import React from 'react';
import SearchInput from '../../components/ui/SearchInput';
import Button from '../../components/ui/Button';

export default function EquipamentosFilters() {
  return (
    <div className="flex flex-col sm:flex-row justify-between items-center gap-4 bg-white p-4 rounded-lg shadow-sm">
      <div className="w-full sm:w-1/3">
        <SearchInput placeholder="Buscar equipamentos..." />
      </div>
      <div className="flex gap-2 w-full sm:w-auto">
        <Button variant="outline">Filtrar</Button>
        <Button variant="primary">+ Novo Equipamento</Button>
      </div>
    </div>
  );
}