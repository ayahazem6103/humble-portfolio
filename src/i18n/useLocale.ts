import { useMemo } from 'react'
import { useParams } from 'react-router'

import { ar } from './ar'
import { en } from './en'
import type { Locale, SectionId } from './types'

const dictionaries = { en, ar } as const

export const sectionIds: SectionId[] = ['home', 'about', 'experience', 'projects', 'education', 'contacts']

export function isLocale(value: string | undefined): value is Locale {
  return value === 'en' || value === 'ar'
}

export function useLocale() {
  const { lang } = useParams()

  const locale: Locale = isLocale(lang) ? lang : 'en'
  const otherLocale: Locale = locale === 'en' ? 'ar' : 'en'
  const strings = dictionaries[locale]

  const otherLocalePath = useMemo(() => `/${otherLocale}`, [otherLocale])

  return {
    locale,
    otherLocale,
    strings,
    sectionIds,
    otherLocalePath,
    dir: locale === 'ar' ? 'rtl' : 'ltr',
  } as const
}
