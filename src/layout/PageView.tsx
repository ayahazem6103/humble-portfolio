import type { ReactNode } from 'react'

type PageViewProps = {
  title: string
  children?: ReactNode
}

export function PageView({ title, children }: PageViewProps) {
  return (
    <section className="w-full px-(--page-inline) py-(--page-block)">
      <h1 className="mb-[clamp(0.75rem,0.5rem+1vw,1.25rem)]">{title}</h1>
      {children}
    </section>
  )
}
