import { useLocale } from '../i18n/useLocale'

export function Experience() {
  const { strings } = useLocale()
  const { experience } = strings

  return (
    <section
      id="experience"
      className="mx-auto w-full max-w-(--max-content) px-(--page-inline) py-(--section-block)"
    >
      <h2 className="text-[clamp(1.6rem,1.3rem+1.5vw,2.5rem)]">{experience.title}</h2>

      <div className="relative mt-10 flex flex-col gap-0">
        {/* Timeline line */}
        <span
          className="absolute start-[0.9rem] top-3 bottom-3 w-px bg-thistle-400/30 lg:start-[1.1rem]"
          aria-hidden="true"
        />

        {experience.items.map((item, index) => (
          <article key={index} className="relative flex gap-5 pb-10 last:pb-0 lg:gap-7">
            {/* Timeline dot */}
            <div className="relative shrink-0">
              <span className="flex size-8 items-center justify-center rounded-full border border-thistle-400/50 bg-jet-950 ring-4 ring-jet-950 lg:size-9">
                <span className="size-2.5 rounded-full bg-thistle-400" />
              </span>
            </div>

            <div className="min-w-0 flex-1 pb-2">
              {/* Header */}
              <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-1">
                <div>
                  <h3 className="text-lg font-bold text-jet-50 lg:text-xl">{item.company}</h3>
                  {item.companyDesc && (
                    <p className="mt-0.5 text-xs text-lavender-400">{item.companyDesc}</p>
                  )}
                </div>
                <div className="flex shrink-0 flex-wrap items-center gap-2">
                  <span className="rounded-full border border-thistle-400/30 bg-thistle-400/10 px-2.5 py-0.5 text-xs font-medium text-thistle-300">
                    {item.type}
                  </span>
                  <span className="text-sm text-lavender-400">{item.period}</span>
                </div>
              </div>
              <p className="mt-1 text-sm font-semibold text-lavender-200">{item.role}</p>

              {/* Bullets */}
              <ul className="mt-3 flex flex-col gap-1.5">
                {item.bullets.map((bullet, bi) => (
                  <li key={bi} className="flex gap-2 text-sm leading-relaxed text-lavender-300">
                    <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-thistle-400/60" aria-hidden="true" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
