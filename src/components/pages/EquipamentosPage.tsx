import React from 'react';
import EquipamentosStatsCards from '../../app/equipamentos/EquipamentosStatsCards';
import EquipamentosFilters from '../../app/equipamentos/EquipamentosFilters';
import EquipamentosTable from '../../app/equipamentos/EquipamentosTable';


export default function EquipamentosPage() {
  return (
    <div className="flex flex-col gap-6 p-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">Equipamentos</h1>
        <p className="text-sm text-gray-500">
          Gerencie o inventário e o status dos equipamentos do sistema.
        </p>
      </div>

      <EquipamentosStatsCards />
      <EquipamentosFilters />
      <EquipamentosTable />
    </div>
  );
}