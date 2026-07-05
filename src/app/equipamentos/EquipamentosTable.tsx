import React from 'react';
import EquipamentoStatusBadge from './EquipamentoStatusBadge';
import EquipamentoActionsMenu from './EquipamentoActionsMenu';

const mockEquipamentos = [
  { id: '1', nome: 'Notebook Dell XPS', categoria: 'Computadores', status: 'disponivel', alocadoPara: '-' },
  { id: '2', nome: 'Monitor AOC IPS', categoria: 'Periféricos', status: 'em_uso', alocadoPara: 'Tiago Vieira' },
  { id: '3', nome: 'Cadeira Ergonômica', categoria: 'Mobiliário', status: 'manutencao', alocadoPara: '-' },
];

export default function EquipamentosTable() {
  return (
    <div className="bg-white rounded-lg shadow-sm overflow-x-auto">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="border-b text-gray-600 bg-gray-50">
            <th className="p-4 font-medium">Nome do Equipamento</th>
            <th className="p-4 font-medium">Categoria</th>
            <th className="p-4 font-medium">Status</th>
            <th className="p-4 font-medium">Alocado para</th>
            <th className="p-4 font-medium text-right">Ações</th>
          </tr>
        </thead>
        <tbody>
          {mockEquipamentos.map((eq) => (
            <tr key={eq.id} className="border-b last:border-0 hover:bg-gray-50">
              <td className="p-4 font-medium text-gray-800">{eq.nome}</td>
              <td className="p-4 text-gray-600">{eq.categoria}</td>
              <td className="p-4">
                <EquipamentoStatusBadge status={eq.status} />
              </td>
              <td className="p-4 text-gray-600">{eq.alocadoPara}</td>
              <td className="p-4 text-right">
                <EquipamentoActionsMenu equipamentoId={eq.id} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}