import type { ButtonHTMLAttributes, ReactNode } from 'react'

type ButtonVariant = 'filled' | 'outline' | 'ghost'

type ButtonProps = {
  variant?: ButtonVariant
  children?: ReactNode
  as?: 'button' | 'a'
  href?: string
  target?: string
  rel?: string
} & ButtonHTMLAttributes<HTMLButtonElement>

const variantClasses: Record<ButtonVariant, string> = {
  filled:
    'bg-thistle-400 text-jet-950 hover:bg-thistle-300 border border-transparent',
  outline:
    'bg-transparent text-jet-50 border border-thistle-400 hover:border-thistle-300 hover:text-jet-50',
  ghost:
    'bg-transparent text-jet-50 border border-transparent hover:text-thistle-300',
}

export function Button({
  variant = 'filled',
  className = '',
  children,
  type = 'button',
  as = 'button',
  href,
  target,
  rel,
  ...props
}: ButtonProps) {
  const classes = [
    'inline-flex min-h-11 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-md px-5 py-2.5 text-sm font-bold tracking-wide transition-colors duration-200',
    variantClasses[variant],
    className,
  ]
    .filter(Boolean)
    .join(' ')

  if (as === 'a' && href) {
    return (
      <a href={href} target={target} rel={rel} className={classes}>
        {children}
      </a>
    )
  }

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  )
}
