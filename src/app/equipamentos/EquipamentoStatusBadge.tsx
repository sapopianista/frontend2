"use client";

import React from 'react';
import Badge from '../../components/ui/Badge';

interface Props {
  status: string;
}

export default function EquipamentoStatusBadge({ status }: Props) {
  let color = 'gray';
  let label = status;

  switch (status) {
    case 'disponivel':
      color = 'green';
      label = 'Disponível';
      break;
    case 'em_uso':
      color = 'blue';
      label = 'Em Uso';
      break;
    case 'manutencao':
      color = 'yellow';
      label = 'Em Manutenção';
      break;
  }

  return <Badge color={color}>{label}</Badge>;
}