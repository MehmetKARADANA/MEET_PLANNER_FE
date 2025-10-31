import type { ButtonHTMLAttributes, ReactElement } from 'react'
import Button from './Button'

interface IconButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  icon: ReactElement
  variant?: import('./Button').ButtonVariant
  size?: Extract<import('./Button').ButtonSize, 'icon'>
  ariaLabel: string
  className?: string
}

export default function IconButton({
  icon,
  variant = 'secondary',
  size = 'icon',
  ariaLabel,
  className,
  ...rest
}: IconButtonProps) {
  return (
    <Button
      variant={variant}
      size={size}
      aria-label={ariaLabel}
      className={className}
      {...rest}
    >
      {icon}
    </Button>
  )
}


