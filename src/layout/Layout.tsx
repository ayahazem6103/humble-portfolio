import { useEffect } from 'react'
import { Navigate, Outlet, useParams } from 'react-router'

import { Header } from '../components/Header'
import { isLocale, useLocale } from '../i18n/useLocale'

export function Layout() {
  const { lang } = useParams()
  const { locale, dir } = useLocale()

  useEffect(() => {
    if (!isLocale(lang)) return
    document.documentElement.lang = locale
    document.documentElement.dir = dir
  }, [lang, locale, dir])

  if (!isLocale(lang)) {
    return <Navigate to="/en" replace />
  }

  return (
    <div className="flex min-h-svh min-w-0 flex-col text-jet-50">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
    </div>
  )
}
