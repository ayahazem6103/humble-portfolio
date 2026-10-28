import { Button } from './Button'
import { TechBar } from './TechBar'
import { useLocale } from '../i18n/useLocale'

export function Hero() {
  const { strings } = useLocale()
  const { hero } = strings

  return (
    <section id="home" className="relative w-full overflow-hidden">
      <div className="mx-auto grid w-full max-w-(--max-content) grid-cols-1 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        <div className="order-2 flex min-w-0 items-center px-(--page-inline) py-2.5 text-center md:order-1 md:py-3.5 md:pe-4 md:text-start lg:pe-6">
          <div className="@container animate-fade-up mx-auto flex w-full min-w-0 flex-col items-center overflow-x-clip md:mx-0 md:items-start">
            {/* Desktop: greeting + rule before name + role */}
            <div className="hidden w-full min-w-0 md:block">
              <p className="whitespace-nowrap font-display text-(length:--hero-greeting) font-bold tracking-tight text-jet-50">
                {hero.greeting}
                <span className="text-thistle-400">,</span>
              </p>
              <p className="mt-[0.4em] flex min-w-0 items-center gap-[0.6em] whitespace-nowrap font-display text-(length:--hero-name) font-medium text-jet-50">
                <span
                  className="inline-block h-[0.14em] w-[3em] shrink-0 bg-thistle-400"
                  aria-hidden="true"
                />
                <span>
                  {hero.namePrefix} {hero.name}
                </span>
              </p>
              <h1 className="mt-[0.25em] whitespace-nowrap font-display text-(length:--hero-role) font-bold tracking-tight text-thistle-300">
                {hero.role}
              </h1>
            </div>

            {/* Narrow: greeting + underlined name + compact role */}
            <div className="w-full min-w-0 md:hidden">
              <p className="whitespace-nowrap font-display text-(length:--hero-greeting) font-bold tracking-tight text-jet-50">
                {hero.greeting}{' '}
                <span className="text-thistle-400" aria-hidden="true">
                  .
                </span>
              </p>
              <p className="mt-[0.5em] whitespace-nowrap font-display text-(length:--hero-name) font-medium text-jet-50">
                <span>{hero.namePrefix} </span>
                <span className="relative inline-block">
                  {hero.name}
                  <span
                    className="absolute inset-x-0 bottom-0 h-[0.14em] translate-y-[0.12em] bg-thistle-400"
                    aria-hidden="true"
                  />
                </span>
              </p>
              <h1 className="mt-[0.4em] whitespace-nowrap font-display text-(length:--hero-role) font-bold tracking-tight text-jet-50">
                {hero.roleCompact}
              </h1>
            </div>

            <div className="mt-[1.25em] flex w-full min-w-0 flex-wrap items-center justify-center gap-3 md:justify-start">
              <Button as="a" href="#contacts" variant="filled">
                {hero.projectCta}
              </Button>
              <Button as="a" href="#about" variant="outline">
                {hero.resumeCta}
              </Button>
            </div>
          </div>
        </div>

        <div className="relative order-1 flex min-h-0 min-w-0 items-end justify-end overflow-hidden md:order-2 md:min-h-full">
          <img
            src="/profile-pic.svg"
            alt={strings.siteName}
            className="block h-auto w-full max-w-full select-none object-contain object-bottom [aspect-ratio:1200/800]"
            width={1200}
            height={800}
            decoding="async"
          />
        </div>
      </div>

      <TechBar />
    </section>
  )
}
