import type { ButtonHTMLAttributes, ReactNode } from 'react'

type ButtonVariant = 'filled' | 'outline'

type ButtonProps = {
  variant?: ButtonVariant
  children?: ReactNode
} & ButtonHTMLAttributes<HTMLButtonElement>

const variantClasses: Record<ButtonVariant, string> = {
  filled:
    'bg-thistle-400 text-jet-950 hover:bg-thistle-300 border border-transparent',
  outline:
    'bg-transparent text-jet-50 border border-thistle-400 hover:border-thistle-300 hover:text-jet-50',
}

export function Button({
  variant = 'filled',
  className = '',
  children,
  type = 'button',
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={[
        'inline-flex h-(--btn-min-h) w-full min-w-0 max-w-(--btn-w) shrink items-center justify-center rounded-(--btn-radius) px-(--btn-px) py-(--btn-py) text-(length:--btn-text) font-semibold transition-colors',
        variantClasses[variant],
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      {...props}
    >
      {children}
    </button>
  )
}
