import type { ServiceItem } from '../i18n/types'

export function ServiceIcon({
  name,
  className = '',
}: {
  name: ServiceItem['icon']
  className?: string
}) {
  return (
    <svg
      className={['size-6 shrink-0 text-thistle-400', className].join(' ')}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {name === 'rag' ? (
        <>
          <path d="M4 6h16" />
          <path d="M4 12h10" />
          <path d="M4 18h14" />
          <path d="M17 10l3 3-3 3" />
        </>
      ) : null}
      {name === 'vision' ? (
        <>
          <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
          <circle cx="12" cy="12" r="3" />
        </>
      ) : null}
      {name === 'deploy' ? (
        <>
          <path d="M12 3v12" />
          <path d="m8 11 4 4 4-4" />
          <path d="M5 19h14" />
        </>
      ) : null}
    </svg>
  )
}
