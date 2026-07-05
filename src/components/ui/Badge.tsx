import React from 'react'

type BadgeVariant = 'success' | 'warning' | 'danger' | 'neutral'

export default function Badge({
  variant = 'neutral',
  children,
}: {
  variant?: BadgeVariant
  children: React.ReactNode
}) {
  return <span className={`badge badge-${variant}`}>{children}</span>
}
