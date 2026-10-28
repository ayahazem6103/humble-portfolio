export type Locale = 'en' | 'ar'

export type SectionId = 'home' | 'about' | 'projects' | 'contacts'

export type ServiceItem = {
  title: string
  description: string
  icon: 'rag' | 'vision' | 'deploy'
}

export type StatItem = {
  value: string
  label: string
}

export type ProjectItem = {
  id: string
  title: string
  description: string
  tags: string[]
  githubUrl?: string
  liveUrl?: string
  visual: 'exam' | 'agent' | 'moderation' | 'rag' | 'interior' | 'vision'
}

export type ChromeStrings = {
  siteName: string
  nav: Record<SectionId, string>
  languageToggle: {
    en: string
    ar: string
  }
  openMenu: string
  closeMenu: string
  hero: {
    greeting: string
    namePrefix: string
    name: string
    role: string
    roleCompact: string
    projectCta: string
    resumeCta: string
  }
  tech: string[]
  about: {
    title: string
    body: string
    services: ServiceItem[]
    stats: StatItem[]
  }
  projects: {
    title: string
    github: string
    live: string
    items: ProjectItem[]
  }
  contact: {
    title: string
    subtitle: string
    name: string
    email: string
    message: string
    send: string
  }
  footer: {
    credit: string
  }
}
