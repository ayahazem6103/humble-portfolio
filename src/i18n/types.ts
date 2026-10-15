export type Locale = 'en' | 'ar'

export type PageId = 'about' | 'experience' | 'projects' | 'education'

export type HeroStrings = {
  greeting: string
  namePrefix: string
  name: string
  role: string
  roleCompact: string
}

export type ChromeStrings = {
  siteName: string
  nav: Record<PageId, string>
  languageToggle: {
    en: string
    ar: string
  }
  hero: HeroStrings
  openMenu: string
  closeMenu: string
}
