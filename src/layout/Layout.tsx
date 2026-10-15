import { useEffect, useId, useState } from 'react'
import { NavLink, Navigate, Outlet, useLocation, useParams } from 'react-router'

import { isLocale, useLocale } from '../i18n/useLocale'

function MenuIcon({ open }: { open: boolean }) {
  return (
    <svg
      className="size-(--nav-icon)"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      aria-hidden="true"
    >
      {open ? (
        <>
          <path d="M6 6l12 12" />
          <path d="M18 6L6 18" />
        </>
      ) : (
        <>
          <path d="M4 7h16" />
          <path d="M4 12h16" />
          <path d="M4 17h16" />
        </>
      )}
    </svg>
  )
}

function LanguageIcon() {
  return (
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
  )
}

export function Layout() {
  const { lang } = useParams()
  const { pathname } = useLocation()
  const { locale, otherLocale, strings, pageIds, otherLocalePath, dir, page } =
    useLocale()
  const [menuOpen, setMenuOpen] = useState(false)
  const menuId = useId()

  useEffect(() => {
    if (!isLocale(lang)) return
    document.documentElement.lang = locale
    document.documentElement.dir = dir
  }, [lang, locale, dir])

  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!menuOpen) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }

    document.addEventListener('keydown', onKeyDown)
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  if (!isLocale(lang)) {
    return <Navigate to={`/en/${page}`} replace />
  }

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    [
      'rounded-xl px-[clamp(0.35rem,1.5cqw,0.5rem)] py-[clamp(0.2rem,1cqw,0.35rem)] transition-colors hover:text-jet-50',
      isActive ? 'text-thistle-400' : '',
    ].join(' ')

  const languageToggle = (
    <NavLink
      to={otherLocalePath}
      className="inline-flex max-w-full min-w-0 items-center gap-[clamp(0.35rem,2cqw,0.5rem)] rounded-xl bg-jet-900 px-[clamp(0.55rem,3cqw,0.75rem)] py-[clamp(0.3rem,1.5cqw,0.4rem)] text-[clamp(0.75rem,0.65rem+2cqw,0.875rem)] font-medium text-thistle-400 transition-colors hover:text-jet-50"
      aria-label={`Switch to ${otherLocale === 'en' ? 'English' : 'Arabic'}`}
    >
      <LanguageIcon />
      <span>{strings.languageToggle[locale]}</span>
    </NavLink>
  )

  return (
    <div className="flex min-h-svh min-w-0 flex-col overflow-x-clip bg-jet-950 text-jet-50">
      <header className="relative z-40 min-w-0">
        <div className="flex w-full min-w-0 items-center justify-between gap-3 px-(--page-inline) py-(--nav-block)">
          <NavLink
            to={`/${locale}/about`}
            className="min-w-0 truncate text-[clamp(0.95rem,0.8rem+1.5vw,1.125rem)] font-semibold tracking-tight text-jet-50"
          >
            {strings.siteName}
          </NavLink>

          <div className="hidden items-center gap-x-5 md:flex">
            <nav
              aria-label="Primary"
              className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-medium text-lavender-300"
            >
              {pageIds.map((pageId) => (
                <NavLink
                  key={pageId}
                  to={`/${locale}/${pageId}`}
                  className={navLinkClass}
                >
                  {strings.nav[pageId]}
                </NavLink>
              ))}
            </nav>
            {languageToggle}
          </div>

          <button
            type="button"
            className="inline-flex shrink-0 items-center justify-center rounded-md p-[clamp(0.35rem,1.5vw,0.5rem)] text-jet-50 transition-colors hover:bg-jet-900 md:hidden"
            aria-expanded={menuOpen}
            aria-controls={menuId}
            aria-label={menuOpen ? strings.closeMenu : strings.openMenu}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <MenuIcon open={menuOpen} />
          </button>
        </div>
      </header>

      <div
        className={[
          'fixed inset-0 z-50 md:hidden',
          menuOpen ? 'pointer-events-auto' : 'pointer-events-none',
        ].join(' ')}
        aria-hidden={!menuOpen}
      >
        <button
          type="button"
          className={[
            'absolute inset-0 bg-jet-950/70 transition-opacity',
            menuOpen ? 'opacity-100' : 'opacity-0',
          ].join(' ')}
          aria-label={strings.closeMenu}
          tabIndex={menuOpen ? 0 : -1}
          onClick={() => setMenuOpen(false)}
        />

        <aside
          id={menuId}
          className={[
            '@container absolute inset-y-0 start-0 flex w-(--sidebar-width) min-w-0 max-w-[85vw] flex-col gap-(--sidebar-gap) overflow-y-auto bg-jet-950 px-(--sidebar-inline) py-(--sidebar-block) shadow-xl transition-transform duration-300',
            menuOpen
              ? 'translate-x-0'
              : 'ltr:-translate-x-full rtl:translate-x-full',
          ].join(' ')}
        >
          <div className="flex min-w-0 items-center justify-between gap-[clamp(0.5rem,3cqw,0.75rem)]">
            <NavLink
              to={`/${locale}/about`}
              className="min-w-0 truncate text-(length:--sidebar-title) font-semibold tracking-tight text-jet-50"
              onClick={() => setMenuOpen(false)}
            >
              {strings.siteName}
            </NavLink>
            <button
              type="button"
              className="inline-flex shrink-0 items-center justify-center rounded-md p-[clamp(0.35rem,2cqw,0.5rem)] text-jet-50 transition-colors hover:bg-jet-900"
              aria-label={strings.closeMenu}
              onClick={() => setMenuOpen(false)}
            >
              <MenuIcon open />
            </button>
          </div>

          <nav
            aria-label="Primary"
            className="flex min-w-0 flex-col gap-(--sidebar-link-gap) text-(length:--sidebar-link) font-medium text-lavender-300"
          >
            {pageIds.map((pageId) => (
              <NavLink
                key={pageId}
                to={`/${locale}/${pageId}`}
                className={navLinkClass}
                onClick={() => setMenuOpen(false)}
              >
                {strings.nav[pageId]}
              </NavLink>
            ))}
          </nav>

          <div className="min-w-0">{languageToggle}</div>
        </aside>
      </div>

      <main className="flex-1">
        <Outlet />
      </main>
    </div>
  )
}
