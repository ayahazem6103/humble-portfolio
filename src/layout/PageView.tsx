import type { ReactNode } from 'react'

type PageViewProps = {
  title: string
  children?: ReactNode
}

export function PageView({ title, children }: PageViewProps) {
  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8 lg:py-12">
      <h1 className="mb-6 sm:mb-8">{title}</h1>
      {children}
    </section>
  )
}
