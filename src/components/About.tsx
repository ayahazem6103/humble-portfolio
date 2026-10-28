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
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
        <ul className="relative flex flex-col gap-10 ps-2">
          <span
            className="absolute start-[1.15rem] top-3 bottom-3 w-px bg-thistle-400/50"
            aria-hidden="true"
          />
          {about.services.map((service) => (
            <li key={service.title} className="relative flex gap-4 ps-10">
              <span className="absolute start-0 top-0 flex size-9 items-center justify-center rounded-full border border-thistle-400/40 bg-jet-950">
                <ServiceIcon name={service.icon} className="size-4" />
              </span>
              <div>
                <h3 className="text-lg font-semibold text-jet-50">
                  {service.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-lavender-300">
                  {service.description}
                </p>
              </div>
            </li>
          ))}
        </ul>

        <div>
          <h2 className="text-[clamp(1.75rem,1.4rem+1.5vw,2.5rem)]">
            {about.title}
          </h2>
          <p className="mt-5 max-w-prose text-lavender-200">{about.body}</p>

          <dl className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-3">
            {about.stats.map((stat) => (
              <div key={stat.label}>
                <dt className="sr-only">{stat.label}</dt>
                <dd>
                  <p className="font-display text-3xl font-bold tracking-tight text-thistle-400 md:text-4xl">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-sm text-lavender-300">{stat.label}</p>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
