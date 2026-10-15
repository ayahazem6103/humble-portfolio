import { Button } from '../../components/Button'
import { useLocale } from '../../i18n/useLocale'

export function ProfileHeader() {
  const { strings } = useLocale()
  const { hero } = strings

  return (
    <section className="w-full min-w-0 px-(--page-inline) pt-(--hero-block-start) pb-(--page-block)">
      <div className="grid w-full min-w-0 grid-cols-1 items-center gap-(--hero-gap) md:grid-cols-2">
        <div className="@container mx-auto flex w-full min-w-0 flex-col items-center overflow-x-clip text-center md:mx-0 md:items-start md:text-start">
          {/* Desktop type: greeting with comma, name with leading rule */}
          <div className="hidden w-full min-w-0 md:block">
            <p className="whitespace-nowrap text-(length:--hero-greeting) font-bold tracking-tight text-jet-50">
              {hero.greeting}
              <span className="text-thistle-400">,</span>
            </p>
            <p className="mt-[0.4em] flex min-w-0 items-center gap-[0.6em] whitespace-nowrap text-(length:--hero-name) font-medium text-jet-50">
              <span
                className="inline-block h-[0.14em] w-[3em] shrink-0 bg-thistle-400"
                aria-hidden="true"
              />
              <span>
                {hero.namePrefix} {hero.name}
              </span>
            </p>
            <h1 className="mt-[0.25em] whitespace-nowrap text-(length:--hero-role) font-bold tracking-tight text-thistle-300">
              {hero.role}
            </h1>
          </div>

          {/* Narrow type: greeting with accent period, underlined name, compact role */}
          <div className="w-full min-w-0 md:hidden">
            <p className="whitespace-nowrap text-(length:--hero-greeting) font-bold tracking-tight text-jet-50">
              {hero.greeting}{' '}
              <span className="text-thistle-400" aria-hidden="true">
                .
              </span>
            </p>
            <p className="mt-[0.5em] whitespace-nowrap text-(length:--hero-name) font-medium text-jet-50">
              <span>{hero.namePrefix} </span>
              <span className="relative inline-block">
                {hero.name}
                <span
                  className="absolute inset-x-0 bottom-0 h-[0.14em] translate-y-[0.12em] bg-thistle-400"
                  aria-hidden="true"
                />
              </span>
            </p>
            <h1 className="mt-[0.4em] whitespace-nowrap text-(length:--hero-role) font-bold tracking-tight text-jet-50">
              {hero.roleCompact}
            </h1>
          </div>

          <div className="mt-[1.25em] flex w-full min-w-0 flex-nowrap items-center justify-center gap-[clamp(0.35rem,2cqw,0.75rem)] md:justify-start">
            <Button
              variant="filled"
              className="flex-1"
              aria-hidden="true"
              tabIndex={-1}
            />
            <Button
              variant="outline"
              className="flex-1"
              aria-hidden="true"
              tabIndex={-1}
            />
          </div>
        </div>

        <div className="relative mx-auto flex w-full min-w-0 max-w-(--hero-portrait) items-center justify-center overflow-visible md:mx-0 md:ms-auto md:justify-end">
          <img
            src="/profile-pic.svg"
            alt={strings.siteName}
            className="h-auto w-full max-w-full object-contain object-center select-none"
            width={744}
            height={732}
            decoding="async"
          />
        </div>
      </div>
    </section>
  )
}
