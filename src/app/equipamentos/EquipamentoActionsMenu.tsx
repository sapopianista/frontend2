"use client";

import React from 'react';

interface Props {
  equipamentoId: string;
}

export default function EquipamentoActionsMenu({ equipamentoId }: Props) {
  return (
    <div className="flex justify-end gap-3 text-sm">
      <button 
        onClick={() => console.log(`Editar ${equipamentoId}`)}
        className="text-blue-600 hover:text-blue-800 font-medium transition-colors"
      >
        Editar
      </button>
      <button 
        onClick={() => console.log(`Excluir ${equipamentoId}`)}
        className="text-red-600 hover:text-red-800 font-medium transition-colors"
      >
        Excluir
      </button>
    </div>
  );
}