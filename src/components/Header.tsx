import { useEffect, useId, useState } from 'react'
import { createPortal } from 'react-dom'
import { NavLink, useLocation } from 'react-router'

import { sectionIds, useLocale } from '../i18n/useLocale'

function MenuIcon({ open }: { open: boolean }) {
  return (
    <svg
      className="size-6"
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

function sectionHref(id: (typeof sectionIds)[number]) {
  return id === 'home' ? '#home' : `#${id}`
}

export function Header() {
  const { locale, otherLocale, strings, otherLocalePath, dir } = useLocale()
  const { pathname } = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState<(typeof sectionIds)[number]>('home')
  const [mounted, setMounted] = useState(false)
  const menuId = useId()

  useEffect(() => {
    setMounted(true)
  }, [])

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

  useEffect(() => {
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el))

    if (!elements.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        const top = visible[0]
        if (
          top?.target.id &&
          sectionIds.includes(top.target.id as (typeof sectionIds)[number])
        ) {
          setActive(top.target.id as (typeof sectionIds)[number])
        }
      },
      { rootMargin: '-35% 0px -50% 0px', threshold: [0.1, 0.35, 0.6] },
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [locale])

  function renderLanguageToggle() {
    return (
      <NavLink
        to={otherLocalePath}
        className="inline-flex items-center gap-2 rounded-md border border-jet-800 px-3 py-1.5 text-xs font-medium text-lavender-200 transition-colors hover:border-thistle-400 hover:text-thistle-300"
        aria-label={`Switch to ${otherLocale === 'en' ? 'English' : 'Arabic'}`}
        onClick={() => setMenuOpen(false)}
      >
        <LanguageIcon />
        <span>{strings.languageToggle[locale]}</span>
      </NavLink>
    )
  }

  function renderNavLinks(className = '') {
    return sectionIds.map((id) => (
      <a
        key={id}
        href={sectionHref(id)}
        className={[
          'rounded-md px-2 py-1 transition-colors hover:text-thistle-300',
          active === id ? 'text-thistle-400' : 'text-lavender-200',
          className,
        ]
          .filter(Boolean)
          .join(' ')}
        onClick={() => setMenuOpen(false)}
      >
        {strings.nav[id]}
      </a>
    ))
  }

  const mobileMenu =
    mounted &&
    createPortal(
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
            'absolute inset-y-0 start-0 flex w-[min(18rem,85vw)] flex-col gap-8 overflow-y-auto border-e border-jet-900 bg-jet-950 px-6 py-6 shadow-xl transition-transform duration-300',
            menuOpen
              ? 'translate-x-0'
              : dir === 'rtl'
                ? 'translate-x-full'
                : '-translate-x-full',
          ].join(' ')}
        >
          <div className="flex items-center justify-between gap-3">
            <a
              href="#home"
              className="font-display text-lg font-bold text-jet-50"
              onClick={() => setMenuOpen(false)}
            >
              {strings.siteName}
            </a>
            <button
              type="button"
              className="rounded-md p-2 text-jet-50 hover:bg-jet-900"
              aria-label={strings.closeMenu}
              onClick={() => setMenuOpen(false)}
            >
              <MenuIcon open />
            </button>
          </div>

          <nav
            aria-label="Primary"
            className="flex flex-col gap-4 text-base font-medium"
          >
            {renderNavLinks('block w-full py-2')}
          </nav>

          <div>{renderLanguageToggle()}</div>
        </aside>
      </div>,
      document.body,
    )

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-jet-900/80 bg-jet-950/85 backdrop-blur-md">
        <div className="mx-auto flex w-full max-w-(--max-content) items-center justify-between gap-3 px-(--page-inline) py-(--nav-block)">
          <a
            href="#home"
            className="font-display text-lg font-bold tracking-tight text-jet-50"
          >
            {strings.siteName}
          </a>

          <div className="hidden items-center gap-6 md:flex">
            <nav
              aria-label="Primary"
              className="flex items-center gap-5 text-sm font-medium"
              dir={dir}
            >
              {renderNavLinks()}
            </nav>
            {renderLanguageToggle()}
          </div>

          <button
            type="button"
            className="inline-flex items-center justify-center rounded-md p-2 text-jet-50 transition-colors hover:bg-jet-900 md:hidden"
            aria-expanded={menuOpen}
            aria-controls={menuId}
            aria-label={menuOpen ? strings.closeMenu : strings.openMenu}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <MenuIcon open={menuOpen} />
          </button>
        </div>
      </header>
      {mobileMenu}
    </>
  )
}
