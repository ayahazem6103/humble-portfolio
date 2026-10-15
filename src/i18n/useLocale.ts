import { useMemo } from 'react'
import { useLocation, useParams } from 'react-router'

import { ar } from './ar'
import { en } from './en'
import type { Locale, PageId } from './types'

const dictionaries = { en, ar } as const

const pageIds: PageId[] = ['about', 'experience', 'projects', 'education']

export function isLocale(value: string | undefined): value is Locale {
  return value === 'en' || value === 'ar'
}

export function useLocale() {
  const { lang } = useParams()
  const { pathname } = useLocation()

  const locale: Locale = isLocale(lang) ? lang : 'en'
  const otherLocale: Locale = locale === 'en' ? 'ar' : 'en'
  const strings = dictionaries[locale]

  const page = useMemo(() => {
    const segment = pathname.split('/')[2]
    return pageIds.find((id) => id === segment) ?? 'about'
  }, [pathname])

  const otherLocalePath = `/${otherLocale}/${page}`

  return {
    locale,
    otherLocale,
    strings,
    page,
    pageIds,
    otherLocalePath,
    dir: locale === 'ar' ? 'rtl' : 'ltr',
  } as const
}
