import type { ButtonHTMLAttributes, PropsWithChildren, ReactNode } from 'react'
import { useButtonsPolicy } from './ButtonsPolicy'

export type ButtonVariant = 'primary' | 'secondary' | 'success' | 'danger' | 'outline' | 'ghost'
export type ButtonSize = 'sm' | 'md' | 'lg' | 'icon'

interface ButtonProps extends PropsWithChildren<ButtonHTMLAttributes<HTMLButtonElement>> {
  variant?: ButtonVariant
  size?: ButtonSize
  fullWidth?: boolean
  className?: string
  isLoading?: boolean
  leftIcon?: ReactNode
  rightIcon?: ReactNode
  loadingText?: string
}

const variantClasses: Record<ButtonVariant, string> = {
  primary: 'bg-primary text-white hover:bg-primary-light',
  secondary: 'bg-gray-700 text-white hover:bg-gray-800',
  success: 'bg-emerald-600 text-white hover:bg-emerald-700',
  danger: 'bg-red-600 text-white hover:bg-red-700',
  outline: 'bg-transparent border border-gray-300 text-gray-800 hover:bg-gray-50',
  ghost: 'bg-transparent text-gray-700 hover:bg-gray-100',
}

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'h-8 px-3 text-xs',
  md: 'h-9 px-4 text-sm',
  lg: 'h-11 px-5 text-base',
  icon: 'h-9 w-9 p-0',
}

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  className = '',
  isLoading = false,
  leftIcon,
  rightIcon,
  loadingText,
  ...rest
}: ButtonProps) {
  const widthClass = fullWidth ? 'w-full' : ''
  const isDisabled = isLoading || rest.disabled
  const policy = useButtonsPolicy()
  if (import.meta.env?.DEV && policy?.mode === 'icon' && size !== 'icon') {
    // eslint-disable-next-line no-console
    console.warn('[ButtonsPolicy] This page is set to icon-only buttons. Use IconButton or size="icon".')
  }
  if (import.meta.env?.DEV && policy?.mode === 'text' && size === 'icon') {
    // eslint-disable-next-line no-console
    console.warn('[ButtonsPolicy] This page is set to text-only buttons. Avoid icon-only buttons here.')
  }
  return (
    <button
      className={`inline-flex items-center justify-center gap-2 rounded-md font-medium transition-colors disabled:opacity-60 disabled:cursor-not-allowed ${variantClasses[variant]} ${sizeClasses[size]} ${widthClass} ${className}`}
      aria-busy={isLoading || undefined}
      disabled={isDisabled}
      {...rest}
    >
      {isLoading && (
        <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" aria-hidden="true">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
        </svg>
      )}
      {!isLoading && leftIcon}
      {isLoading ? (loadingText ?? 'Yükleniyor...') : children}
      {!isLoading && rightIcon}
    </button>
  )
}


