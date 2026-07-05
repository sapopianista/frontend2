import React from 'react'

export default function StatCard({
  label,
  value,
  description,
  accent = 'blue',
}: {
  label: string
  value: string
  description?: string
  accent?: 'blue' | 'green' | 'amber' | 'violet'
}) {
  return (
    <article className={`stat-card stat-card-${accent}`}>
      <span className="stat-label">{label}</span>
      <strong className="stat-value">{value}</strong>
      {description ? <p className="stat-description">{description}</p> : null}
    </article>
  )
}
