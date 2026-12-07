import type { ReactNode } from 'react'

import { useLocale } from '../i18n/useLocale'

function SocialLink({
  href,
  label,
  children,
}: {
  href: string
  label: string
  children: ReactNode
}) {
  return (
    <a
      href={href}
      aria-label={label}
      className="inline-flex size-10 items-center justify-center rounded-full border border-jet-800 text-lavender-200 transition-colors hover:border-thistle-400 hover:text-thistle-300"
      target="_blank"
      rel="noreferrer"
    >
      {children}
    </a>
  )
}

export function Footer() {
  const { strings } = useLocale()

  return (
    <footer className="border-t border-jet-900 px-(--page-inline) py-8 text-center md:py-12">
      <p className="font-display text-base font-bold md:text-lg">{strings.siteName}</p>
      <p className="mt-2 text-sm text-lavender-400">{strings.footer.credit}</p>

      <div className="mt-5 flex items-center justify-center gap-3 md:mt-6">
        <SocialLink href="mailto:aya.hazem6103@gmail.com" label="Email">
          <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
            <path d="M4 6h16v12H4z" />
            <path d="m4 7 8 6 8-6" />
          </svg>
        </SocialLink>
        <SocialLink href="https://github.com/ayahazem6103" label="GitHub">
          <img src="/contact-icons/github-light.svg" alt="" className="size-4 opacity-80" />
        </SocialLink>
        <SocialLink href="https://linkedin.com/in/ayahazem6103" label="LinkedIn">
          <img src="/contact-icons/linkedin-light.svg" alt="" className="size-4 opacity-80" />
        </SocialLink>
      </div>
    </footer>
  )
}
