import { useEffect } from 'react'
import { NavLink, Navigate, Outlet, useParams } from 'react-router'

import { isLocale, useLocale } from '../i18n/useLocale'

export function Layout() {
  const { lang } = useParams()
  const { locale, otherLocale, strings, pageIds, otherLocalePath, dir, page } =
    useLocale()

  useEffect(() => {
    if (!isLocale(lang)) return
    document.documentElement.lang = locale
    document.documentElement.dir = dir
  }, [lang, locale, dir])

  if (!isLocale(lang)) {
    return <Navigate to={`/en/${page}`} replace />
  }

  return (
    <div className="flex min-h-svh flex-col bg-jet-950 text-jet-50">
      <header className="bg-ink-900">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-4 py-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <NavLink
            to={`/${locale}/about`}
            className="text-lg font-semibold tracking-tight text-jet-50"
          >
            {strings.siteName}
          </NavLink>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <nav
              aria-label="Primary"
              className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-medium text-lavender-300"
            >
              {pageIds.map((pageId) => (
                <NavLink
                  key={pageId}
                  to={`/${locale}/${pageId}`}
                  className={({ isActive }) =>
                    [
                      'rounded-2xl px-2 py-1 transition-colors hover:text-jet-50',
                      isActive ? 'text-thistle-400' : '',
                    ].join(' ')
                  }
                >
                  {strings.nav[pageId]}
                </NavLink>
              ))}
            </nav>

            <NavLink
              to={otherLocalePath}
              className="inline-flex items-center gap-2 rounded-2xl bg-jet-900 px-3 py-1.5 text-sm font-medium text-thistle-400 transition-colors hover:text-jet-50"
              aria-label={`Switch to ${otherLocale === 'en' ? 'English' : 'Arabic'}`}
            >
              <svg
                className="size-4 shrink-0"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="10" />
                <path d="M2 12h20" />
                <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
              </svg>
              <span>{strings.languageToggle[locale]}</span>
            </NavLink>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <Outlet />
      </main>
    </div>
  )
}
