import React from 'react'

type ButtonVariant = 'primary' | 'secondary' | 'ghost'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  icon?: React.ReactNode
}

export default function Button({
  variant = 'primary',
  icon,
  className = '',
  children,
  ...props
}: ButtonProps) {
  const variantClass =
    variant === 'secondary'
      ? 'btn btn-secondary'
      : variant === 'ghost'
        ? 'btn btn-ghost'
        : 'btn btn-primary'

  return (
    <button {...props} className={`${variantClass} ${className}`.trim()}>
      <span>{children}</span>
      {icon ? <span className="btn-icon">{icon}</span> : null}
    </button>
  )
}
