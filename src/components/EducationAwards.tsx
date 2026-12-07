import { useLocale } from '../i18n/useLocale'

function GradCapIcon({ className = '' }: { className?: string }) {
  return (
    <svg
      className={['size-4 shrink-0 text-thistle-400', className].join(' ')}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
      <path d="M6 12v5c3 3 9 3 12 0v-5" />
    </svg>
  )
}

function TrophyIcon({ className = '' }: { className?: string }) {
  return (
    <svg
      className={['size-4 shrink-0 text-thistle-400', className].join(' ')}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
      <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
      <path d="M4 22h16" />
      <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
      <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
      <path d="M18 2H6v7a6 6 0 0 0 12 0V2z" />
    </svg>
  )
}

function CertIcon({ className = '' }: { className?: string }) {
  return (
    <svg
      className={['size-4 shrink-0 text-thistle-400', className].join(' ')}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="8" r="6" />
      <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
    </svg>
  )
}

export function EducationAwards() {
  const { strings } = useLocale()
  const { education } = strings

  return (
    <section
      id="education"
      className="mx-auto w-full max-w-(--max-content) px-(--page-inline) py-(--section-block)"
    >
      <h2 className="text-[clamp(1.6rem,1.3rem+1.5vw,2.5rem)]">{education.title}</h2>

      <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
        {/* Education */}
        <div>
          <ul className="flex flex-col gap-5">
            {education.items.map((item, i) => (
              <li
                key={i}
                className="flex gap-3 rounded-xl border border-jet-800 bg-jet-900/40 p-5"
              >
                <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full border border-thistle-400/40 bg-jet-950">
                  <GradCapIcon />
                </span>
                <div className="min-w-0">
                  <p className="font-semibold text-jet-50 leading-snug">{item.degree}</p>
                  <p className="mt-0.5 text-sm text-lavender-300">{item.institution}</p>
                  <div className="mt-2 flex flex-wrap items-center gap-2">
                    <span className="text-xs text-lavender-400">{item.period}</span>
                    {item.grade && (
                      <span className="rounded-full border border-thistle-400/30 bg-thistle-400/10 px-2 py-0.5 text-xs font-medium text-thistle-300">
                        {item.grade}
                      </span>
                    )}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Awards & Certifications */}
        <div className="flex flex-col gap-8">
          {/* Awards */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-widest text-lavender-400">
              {education.awardsTitle}
            </h3>
            <ul className="flex flex-col gap-3">
              {education.awards.map((award, i) => (
                <li key={i} className="flex gap-3">
                  <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full border border-thistle-400/40 bg-jet-950">
                    <TrophyIcon />
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-jet-50 leading-snug">{award.title}</p>
                    {award.description && (
                      <p className="mt-0.5 text-xs leading-relaxed text-lavender-400">{award.description}</p>
                    )}
                    <p className="mt-1 text-xs text-lavender-500">{award.date}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Certifications */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-widest text-lavender-400">
              {education.certsTitle}
            </h3>
            <ul className="flex flex-col gap-3">
              {education.certs.map((cert, i) => (
                <li key={i} className="flex gap-3">
                  <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full border border-thistle-400/40 bg-jet-950">
                    <CertIcon />
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-jet-50 leading-snug">{cert.title}</p>
                    {cert.description && (
                      <p className="mt-0.5 text-xs text-lavender-400">{cert.description}</p>
                    )}
                    <p className="mt-1 text-xs text-lavender-500">{cert.date}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
