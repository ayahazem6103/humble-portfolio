import { useLocale } from '../i18n/useLocale'

export function TechBar() {
  const { strings } = useLocale()

  return (
    <div className="animate-fade-up-delay-2 m-0 border-y border-jet-900 bg-jet-900/55 p-0">
      <div className="mx-auto flex w-full max-w-(--max-content) flex-wrap items-center justify-center gap-x-6 gap-y-2 px-(--page-inline) py-3 text-sm font-medium tracking-wide text-lavender-300 md:justify-between md:gap-x-3 md:text-[0.95rem]">
        {strings.tech.map((item) => (
          <span key={item} className="whitespace-nowrap">
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}
