"use client";

import React from 'react';
import StatCard from '../../components/ui/StatCard';

export default function EquipamentosStatsCards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <StatCard title="Total de Equipamentos" value="124" trend="+5%" />
      <StatCard title="Em Manutenção" value="12" trend="-2%" />
      <StatCard title="Disponíveis" value="110" trend="+10%" />
    </div>
  );
}