import type { ReactNode } from 'react'
import { Button } from '../ui/button'

export interface StyledButtonProps {
  className?: string
  children?: ReactNode
}

export function StyledButton({
  className,
  children,
  ...props
}: StyledButtonProps) {
  return (
    <Button className={`cursor-pointer ${className}`} {...props}>
      {children}
    </Button>
  )
}
