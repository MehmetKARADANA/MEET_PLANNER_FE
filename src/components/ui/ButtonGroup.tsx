import type { PropsWithChildren } from 'react'

type Align = 'start' | 'center' | 'end' | 'between'

interface ButtonGroupProps extends PropsWithChildren {
  align?: Align
  wrap?: boolean
  className?: string
}

const alignToClass: Record<Align, string> = {
  start: 'justify-start',
  center: 'justify-center',
  end: 'justify-end',
  between: 'justify-between',
}

export default function ButtonGroup({
  children,
  align = 'end',
  wrap = true,
  className = '',
}: ButtonGroupProps) {
  const wrapClass = wrap ? 'flex-wrap' : 'flex-nowrap'
  return (
    <div className={`flex ${wrapClass} items-center gap-2 ${alignToClass[align]} ${className}`}>
      {children}
    </div>
  )
}


