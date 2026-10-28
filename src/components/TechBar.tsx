import { useLocale } from '../i18n/useLocale'

export function TechBar() {
  const { strings } = useLocale()

  return (
    <div className="animate-fade-up-delay-2 m-0 border-y border-jet-900 bg-jet-900/55 p-0">
      <div className="mx-auto w-full max-w-(--max-content) overflow-x-auto [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <div className="flex w-max min-w-full items-center justify-start gap-5 px-(--page-inline) py-2.5 text-xs font-semibold tracking-wide text-lavender-300 sm:justify-center sm:gap-6 sm:text-sm md:w-full md:justify-between md:gap-3 md:py-3 md:text-[0.95rem]">
          {strings.tech.map((item) => (
            <span key={item} className="shrink-0 whitespace-nowrap">
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
