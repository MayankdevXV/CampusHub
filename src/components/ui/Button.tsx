import type { ButtonHTMLAttributes, ReactNode } from 'react'

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'coral'
type ButtonSize = 'sm' | 'md' | 'lg'

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: ButtonSize
  children: ReactNode
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-brand-purple text-white shadow-sm shadow-brand-purple/25 hover:bg-violet-700 focus-visible:ring-brand-purple',
  secondary:
    'bg-brand-blue text-white shadow-sm shadow-brand-blue/25 hover:bg-blue-700 focus-visible:ring-brand-blue',
  coral:
    'bg-brand-coral text-white shadow-sm shadow-brand-coral/30 hover:bg-rose-500 focus-visible:ring-brand-coral',
  outline:
    'border border-[var(--surface-border)] bg-[var(--surface-card)] text-[var(--text-primary)] hover:border-brand-purple/45 hover:text-brand-purple dark:hover:text-violet-300 focus-visible:ring-brand-purple',
  ghost:
    'text-[var(--text-muted)] hover:bg-[var(--surface-muted)] hover:text-[var(--text-primary)] focus-visible:ring-brand-purple',
}

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'h-9 px-3.5 text-sm gap-1.5',
  md: 'h-11 px-5 text-sm gap-2',
  lg: 'h-12 px-6 text-base gap-2',
}

/**
 * Reusable rounded button following CampusHub's design system.
 */
export function Button({
  variant = 'primary',
  size = 'md',
  type = 'button',
  className = '',
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`inline-flex cursor-pointer items-center justify-center rounded-full font-semibold transition-all duration-150 focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50 ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}
