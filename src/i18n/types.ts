export type Locale = 'en' | 'ar'

export type SectionId = 'home' | 'about' | 'experience' | 'projects' | 'education' | 'contacts'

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

export type ExperienceItem = {
  company: string
  companyDesc?: string
  role: string
  period: string
  type: string
  bullets: string[]
}

export type EducationItem = {
  degree: string
  institution: string
  period: string
  grade?: string
}

export type AwardItem = {
  title: string
  date: string
  description?: string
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
  experience: {
    title: string
    items: ExperienceItem[]
  }
  projects: {
    title: string
    github: string
    live: string
    items: ProjectItem[]
  }
  education: {
    title: string
    items: EducationItem[]
    awardsTitle: string
    awards: AwardItem[]
    certsTitle: string
    certs: AwardItem[]
  }
  contact: {
    title: string
    subtitle: string
    whatsapp: string
    email: string
  }
  footer: {
    credit: string
  }
}
