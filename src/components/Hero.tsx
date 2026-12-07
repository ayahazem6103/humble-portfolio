import { Button } from './Button'
import { TechBar } from './TechBar'
import { useLocale } from '../i18n/useLocale'

export function Hero() {
  const { strings } = useLocale()
  const { hero } = strings

  return (
    <section id="home" className="relative w-full overflow-hidden">
      <div className="mx-auto flex w-full max-w-(--max-content) flex-col items-center px-(--page-inline) pt-10 pb-6 text-center sm:pt-14">
        <div className="animate-fade-up flex w-full max-w-3xl flex-col items-center">
          <p className="font-display text-(length:--hero-greeting) font-extrabold tracking-tight text-jet-50">
            {hero.greeting}
            <span className="text-thistle-400" aria-hidden="true"> .</span>
          </p>

          <div className="relative mt-0 inline-flex max-w-full items-center justify-center gap-x-[0.35em] whitespace-nowrap font-display text-(length:--hero-name) font-bold text-jet-50 sm:mt-[0.4em] sm:gap-x-[0.6em]">
            <span>{hero.namePrefix}</span>
            <span className="relative inline-block">
              {hero.name}
              <span
                className="absolute inset-x-0 bottom-0 h-[0.14em] translate-y-[0.12em] bg-thistle-400"
                aria-hidden="true"
              />
            </span>
          </div>

          <h1 className="mt-[0.35em] w-full font-display text-(length:--hero-role) font-extrabold tracking-tight text-thistle-300 sm:mt-[0.25em]">
            <span className="sm:hidden">{hero.roleCompact}</span>
            <span className="hidden sm:inline">{hero.role}</span>
          </h1>

          <div className="mt-5 flex w-full max-w-[66.666%] flex-col items-stretch gap-2.5 sm:mx-0 sm:mt-[1.25em] sm:w-auto sm:max-w-none sm:flex-row sm:flex-wrap sm:items-center sm:justify-center sm:gap-3">
            <Button as="a" href="#contacts" variant="filled" className="w-full sm:w-auto">
              {hero.projectCta}
            </Button>
            <Button as="a" href="https://drive.google.com/file/d/1bU4cLf6cg4ofoLCYl48Ljofxrpm4pf7e/view?usp=sharing" target="_blank" rel="noopener noreferrer" variant="outline" className="w-full sm:w-auto">
              {hero.resumeCta}
            </Button>
          </div>
        </div>
      </div>

      <TechBar />
    </section>
  )
}
