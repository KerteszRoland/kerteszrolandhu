import type { Locale } from '#/lib/i18n/config'

export type ProfessionalProject = {
  name: string
  url: string
  summary: string
  highlights: string[]
  technologies: string[]
}

export type ExperienceEntry = {
  company: string
  role: string
  period: string
  summary: string[]
  projects: ProfessionalProject[]
}

export type PersonalProject = {
  name: string
  url: string
  period: string
  summary: string
  technologies: string[]
}

export type EducationEntry = {
  period: string
  institution: string
  degree: string
}

export type LanguageEntry = {
  name: string
  level: string
}

export type PortfolioContent = {
  name: string
  role: string
  location: string
  email: string
  github: string
  linkedin: string
  profile: string[]
  calLink: string
  cvLink: string
  experience: ExperienceEntry
  personalProjects: PersonalProject[]
  skills: string[]
  education: EducationEntry
  languages: LanguageEntry[]
}

export type PortfolioByLocale = Record<Locale, PortfolioContent>

export const portfolioContent: PortfolioByLocale = {
  en: {
    name: 'Roland Kertész',
    role: 'Full-Stack Developer · Solopreneur Freelancer',
    location: 'Budapest, Hungary',
    email: 'kerteszroland02@gmail.com',
    github: 'https://github.com/KerteszRoland',
    linkedin: 'https://www.linkedin.com/in/kerteszroland',
    profile: [
      'I have been passionate about IT since elementary school, where my programming journey started with Turbo Pascal.',
      'Since summer 2024 I have focused deeply on Node.js backend development, building full-stack features independently and shipping real products in production.',
    ],
    calLink: 'mailto:kerteszroland02@gmail.com?subject=Discovery%20Call',
    cvLink: '/Roland-Kertesz-CV-2026-02-23.pdf',
    experience: {
      company: 'IT Squad Informatikai Szolgáltató Kft.',
      role: 'Full-Stack Developer',
      period: '2022.06 – 2025.07',
      summary: [
        'Shipped multiple mobile apps and websites, and contributed to migrating a major legacy platform.',
        'Built strong teamwork, communication, and project delivery skills through client-facing product work.',
      ],
      projects: [
        {
          name: 'Programturizmus',
          url: 'https://programturizmus.hu',
          summary:
            'A high-traffic Hungarian platform where users discover festivals, events, and local programs.',
          highlights: [
            'Migrated a 17+ year old product with 500,000+ monthly visitors to a new stack without full documentation.',
            'Developed user-facing layouts and custom advertising panels.',
            'Contributed heavily to backend repositories and technical SEO work.',
          ],
          technologies: ['Next.js', 'Tailwind CSS', 'Express.js', 'Microservices', 'Docker', 'PostgreSQL', 'MongoDB'],
        },
        {
          name: 'TenWeekTitan',
          url: 'https://tenweektitan.com',
          summary:
            'A fitness application guiding users through a 10-week workout transformation program.',
          highlights: [
            'Worked on React Native app features and the Next.js landing site.',
            'Implemented major parts of the active exercise screen, including timer and video flow.',
          ],
          technologies: ['React Native', 'Framer Motion', 'Next.js'],
        },
      ],
    },
    personalProjects: [
      {
        name: 'AI Poker Coach',
        url: 'https://ai-poker-coach.vercel.app',
        period: '2025 Summer',
        summary:
          'A poker coaching app that helps players learn from online poker mistakes with structured feedback.',
        technologies: ['Next.js', 'Tailwind CSS', 'shadcn/ui', 'Rust', 'PostgreSQL', 'Drizzle'],
      },
      {
        name: 'CS Event Detector',
        url: '#',
        period: '2024 Fall',
        summary:
          'A computer vision tool that detects in-game events directly from raw gameplay video data.',
        technologies: ['C++', 'CUDA', 'Python'],
      },
    ],
    skills: [
      'JavaScript/TypeScript',
      'React, Next.js, React Native',
      'Node.js, Express.js',
      'Tailwind CSS, shadcn/ui',
      'TypeORM, PostgreSQL, MongoDB',
      'Docker, Git',
      'Python, HTML, CSS, SCSS, SQL',
      'Semrush, Screaming Frog',
      'GitHub, Bitbucket',
      'Figma, Jira, Confluence, Slack',
    ],
    education: {
      period: '2022 – 2026',
      institution: 'Óbuda University · John von Neumann Faculty of Informatics',
      degree: 'BSc Computer Science',
    },
    languages: [
      { name: 'Hungarian', level: 'Fluent' },
      { name: 'English', level: 'Intermediate' },
    ],
  },
  hu: {
    name: 'Kertész Roland',
    role: 'Full-Stack fejlesztő · Solopreneur freelancer',
    location: 'Budapest, Magyarország',
    email: 'kerteszroland02@gmail.com',
    github: 'https://github.com/KerteszRoland',
    linkedin: 'https://www.linkedin.com/in/kerteszroland',
    profile: [
      'Az informatika már általános iskola óta közel áll hozzám, a programozást Turbo Pascallal kezdtem.',
      '2024 nyarától mélyebben foglalkozom Node.js backend fejlesztéssel, és önállóan is szállítok full-stack funkciókat éles termékekbe.',
    ],
    calLink: 'mailto:kerteszroland02@gmail.com?subject=Időpont%20egyeztetés',
    cvLink: '/Roland-Kertesz-CV-2026-02-23.pdf',
    experience: {
      company: 'IT Squad Informatikai Szolgáltató Kft.',
      role: 'Full-Stack fejlesztő',
      period: '2022.06 – 2025.07',
      summary: [
        'Több mobilalkalmazás és weboldal fejlesztésében vettem részt, valamint egy nagy legacy platform migrációjában.',
        'Komoly tapasztalatot szereztem csapatmunkában, kommunikációban és projektkiszállításban.',
      ],
      projects: [
        {
          name: 'Programturizmus',
          url: 'https://programturizmus.hu',
          summary:
            'Nagy látogatottságú magyar platform, ahol a felhasználók fesztiválokat, rendezvényeket és programokat találnak.',
          highlights: [
            'Egy 17+ éves, havi 500 000+ látogatós terméket migráltunk új stackre dokumentáció nélkül.',
            'Felhasználói felületeket és egyedi hirdetési paneleket fejlesztettem.',
            'Jelentős backend hozzájárulás és üzletileg kritikus SEO feladatok.',
          ],
          technologies: ['Next.js', 'Tailwind CSS', 'Express.js', 'Mikroszervizek', 'Docker', 'PostgreSQL', 'MongoDB'],
        },
        {
          name: 'TenWeekTitan',
          url: 'https://tenweektitan.com',
          summary:
            '10 hetes átalakulási programot támogató fitness alkalmazás heti edzéstervekkel.',
          highlights: [
            'React Native app funkciókon és a Next.js landing oldalon dolgoztam.',
            'Fő hozzájárulásom az aktív edzés képernyő (időzítő + videó) fejlesztése volt.',
          ],
          technologies: ['React Native', 'Framer Motion', 'Next.js'],
        },
      ],
    },
    personalProjects: [
      {
        name: 'AI Poker Coach',
        url: 'https://ai-poker-coach.vercel.app',
        period: '2025 nyár',
        summary:
          'Poker coaching alkalmazás, amely segít tanulni az online pókeres hibákból.',
        technologies: ['Next.js', 'Tailwind CSS', 'shadcn/ui', 'Rust', 'PostgreSQL', 'Drizzle'],
      },
      {
        name: 'CS Event Detector',
        url: '#',
        period: '2024 ősz',
        summary:
          'Számítógépes látás alapú eszköz, amely kizárólag videóadatból detektál játékeseményeket.',
        technologies: ['C++', 'CUDA', 'Python'],
      },
    ],
    skills: [
      'JavaScript/TypeScript',
      'React, Next.js, React Native',
      'Node.js, Express.js',
      'Tailwind CSS, shadcn/ui',
      'TypeORM, PostgreSQL, MongoDB',
      'Docker, Git',
      'Python, HTML, CSS, SCSS, SQL',
      'Semrush, Screaming Frog',
      'GitHub, Bitbucket',
      'Figma, Jira, Confluence, Slack',
    ],
    education: {
      period: '2022 – 2026',
      institution: 'Óbudai Egyetem · Neumann János Informatikai Kar',
      degree: 'BSc programtervező informatikus',
    },
    languages: [
      { name: 'Magyar', level: 'Folyékony' },
      { name: 'Angol', level: 'Középszint' },
    ],
  },
}
