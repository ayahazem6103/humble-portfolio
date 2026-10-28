import { ServiceIcon } from './ServiceIcon'
import { useLocale } from '../i18n/useLocale'

export function About() {
  const { strings } = useLocale()
  const { about } = strings

  return (
    <section
      id="about"
      className="mx-auto w-full max-w-(--max-content) px-(--page-inline) py-(--section-block)"
    >
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
        <div className="order-1 lg:order-2">
          <h2 className="text-[clamp(1.6rem,1.3rem+1.5vw,2.5rem)]">
            {about.title}
          </h2>
          <p className="mt-4 text-lavender-200 md:mt-5 md:max-w-prose">
            {about.body}
          </p>

          <dl className="mt-8 grid grid-cols-3 gap-3 sm:mt-10 sm:gap-8">
            {about.stats.map((stat) => (
              <div key={stat.label} className="min-w-0">
                <dt className="sr-only">{stat.label}</dt>
                <dd>
                  <p className="font-display text-[clamp(1.35rem,4.5vw,2.25rem)] font-extrabold tracking-tight text-thistle-400 sm:text-3xl md:text-4xl">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-[0.7rem] leading-snug text-lavender-300 sm:text-sm">
                    {stat.label}
                  </p>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <ul className="relative order-2 flex flex-col gap-8 ps-1 lg:order-1 lg:gap-10 lg:ps-2">
          <span
            className="absolute start-[0.95rem] top-3 bottom-3 w-px bg-thistle-400/50 lg:start-[1.15rem]"
            aria-hidden="true"
          />
          {about.services.map((service) => (
            <li
              key={service.title}
              className="relative flex gap-3 ps-9 lg:gap-4 lg:ps-10"
            >
              <span className="absolute start-0 top-0 flex size-8 items-center justify-center rounded-full border border-thistle-400/40 bg-jet-950 lg:size-9">
                <ServiceIcon name={service.icon} className="size-3.5 lg:size-4" />
              </span>
              <div className="min-w-0">
                <h3 className="text-base font-bold text-jet-50 lg:text-lg">
                  {service.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-lavender-300 lg:mt-1.5">
                  {service.description}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
