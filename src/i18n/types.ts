export type Locale = 'en' | 'ar'

export type PageId = 'about' | 'experience' | 'projects' | 'education'

export type ChromeStrings = {
  siteName: string
  nav: Record<PageId, string>
  languageToggle: {
    en: string
    ar: string
  }
}
