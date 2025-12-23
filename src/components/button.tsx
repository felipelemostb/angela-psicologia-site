'use client'
import React from 'react'

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'ghost'
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className = '', variant = 'primary', children, ...props }, ref) => {
    const base = 'btn'
    const variantClass = variant === 'primary' ? 'btn-primary' : 'btn-ghost'
    return (
      <button ref={ref} className={`${base} ${variantClass} ${className}`} {...props}>
        {children}
      </button>
    )
  }
)

Button.displayName = 'Button'
