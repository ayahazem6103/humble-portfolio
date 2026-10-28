import { Button } from './Button'
import { TechBar } from './TechBar'
import { useLocale } from '../i18n/useLocale'

/** Shared stack width so portrait and type share one measure below lg (incl. 800×500) */
const stackWidth = 'w-full max-w-[min(100%,24rem)] lg:max-w-none'

export function Hero() {
  const { strings } = useLocale()
  const { hero } = strings

  return (
    <section id="home" className="relative w-full overflow-hidden">
      <div className="mx-auto grid w-full max-w-(--max-content) grid-cols-1 justify-items-center px-(--page-inline) lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:justify-items-stretch">
        <div
          className={`@container order-1 flex min-w-0 flex-col items-center pt-5 pb-4 text-center lg:w-full lg:items-start lg:justify-center lg:py-3.5 lg:pe-4 lg:text-start xl:pe-6 ${stackWidth}`}
        >
          <div className="animate-fade-up flex w-full min-w-0 flex-col items-center lg:items-start">
            <p className="w-full whitespace-nowrap text-center font-display text-(length:--hero-greeting) font-extrabold tracking-tight text-jet-50 lg:text-start">
              {hero.greeting}
              <span className="text-thistle-400 lg:hidden" aria-hidden="true">
                {' '}
                .
              </span>
              <span className="hidden text-thistle-400 lg:inline">,</span>
            </p>

            {/* Line from page edge; “I'm Aya Hazem” starts after it */}
            <div className="relative mt-0 inline-flex max-w-full items-center justify-center gap-x-[0.35em] whitespace-nowrap font-display text-(length:--hero-name) font-bold text-jet-50 lg:mt-[0.4em] lg:justify-start lg:gap-x-[0.6em]">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 end-full me-[0.6em] hidden h-[0.14em] w-[100vw] -translate-y-1/2 bg-thistle-400 lg:block"
              />
              <span>{hero.namePrefix}</span>
              <span className="relative inline-block">
                {hero.name}
                <span
                  className="absolute inset-x-0 bottom-0 h-[0.14em] translate-y-[0.12em] bg-thistle-400 lg:hidden"
                  aria-hidden="true"
                />
              </span>
            </div>

            <h1 className="mt-[0.35em] w-full whitespace-nowrap text-center font-display text-(length:--hero-role) font-extrabold tracking-tight text-jet-50 lg:mt-[0.25em] lg:text-start lg:text-thistle-300">
              <span className="lg:hidden">{hero.roleCompact}</span>
              <span className="hidden lg:inline">{hero.role}</span>
            </h1>

            {/* Stacked: matched width, max 2/3 of text column; row: content-sized */}
            <div className="mt-5 mx-auto flex w-full max-w-[66.666%] flex-col items-stretch gap-2.5 sm:mx-0 sm:mt-[1.25em] sm:w-auto sm:max-w-none sm:flex-row sm:flex-wrap sm:items-center sm:justify-center sm:gap-3 lg:justify-start">
              <Button as="a" href="#contacts" variant="filled" className="w-full sm:w-auto">
                {hero.projectCta}
              </Button>
              <Button as="a" href="#about" variant="outline" className="w-full sm:w-auto">
                {hero.resumeCta}
              </Button>
            </div>
          </div>
        </div>

        <div
          className={`relative order-2 w-full min-w-0 leading-none lg:flex lg:justify-end ${stackWidth}`}
        >
          <picture className="block w-full leading-none">
            <source
              media="(max-width: 1023px)"
              srcSet="/profile-pic_500x500.svg"
              width={439}
              height={360}
            />
            <img
              src="/profile-pic.svg"
              alt={strings.siteName}
              className="block h-auto w-full max-w-full select-none object-contain lg:aspect-[1200/800]"
              width={1200}
              height={800}
              decoding="async"
            />
          </picture>
        </div>
      </div>

      <TechBar />
    </section>
  )
}
