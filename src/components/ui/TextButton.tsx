import type { PropsWithChildren } from 'react'
import Button from './Button'

interface TextButtonProps extends PropsWithChildren<import('react').ButtonHTMLAttributes<HTMLButtonElement>> {
  variant?: import('./Button').ButtonVariant
  size?: Exclude<import('./Button').ButtonSize, 'icon'>
  className?: string
}

export default function TextButton({
  children,
  variant = 'primary',
  size = 'md',
  className,
  ...rest
}: TextButtonProps) {
  return (
    <Button variant={variant} size={size} className={className} {...rest}>
      {children}
    </Button>
  )
}


