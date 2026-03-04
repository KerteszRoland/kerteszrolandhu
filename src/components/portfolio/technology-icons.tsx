import {
  AppWindow,
  Boxes,
  Braces,
  Container,
  Cpu,
  Database,
  Flame,
  Globe,
  LayoutTemplate,
  Move3d,
  Server,
  Smartphone,
  Wind,
  type LucideIcon,
} from 'lucide-react'

type TechnologyIconListProps = {
  technologies: string[]
  ariaLabel: string
}

type TechnologyMeta = {
  label: string
  Icon: LucideIcon
}

function getTechnologyMeta(technology: string): TechnologyMeta {
  const value = technology.toLowerCase()

  if (value.includes('next')) return { label: 'Next.js', Icon: Globe }
  if (value.includes('tailwind')) return { label: 'Tailwind CSS', Icon: Wind }
  if (value.includes('express')) return { label: 'Express.js', Icon: Server }
  if (value.includes('microservice') || value.includes('mikroszerv')) return { label: 'Microservices', Icon: Boxes }
  if (value.includes('docker')) return { label: 'Docker', Icon: Container }
  if (value.includes('postgre')) return { label: 'PostgreSQL', Icon: Database }
  if (value.includes('mongo')) return { label: 'MongoDB', Icon: Database }
  if (value.includes('react native')) return { label: 'React Native', Icon: Smartphone }
  if (value.includes('framer')) return { label: 'Framer Motion', Icon: Move3d }
  if (value.includes('rust')) return { label: 'Rust', Icon: Flame }
  if (value.includes('drizzle')) return { label: 'Drizzle ORM', Icon: Database }
  if (value.includes('cuda')) return { label: 'CUDA', Icon: Cpu }
  if (value.includes('python')) return { label: 'Python', Icon: AppWindow }
  if (value.includes('c++')) return { label: 'C++', Icon: Braces }
  if (value.includes('shadcn')) return { label: 'shadcn/ui', Icon: LayoutTemplate }

  return { label: technology, Icon: AppWindow }
}

export function TechnologyIconList({ technologies, ariaLabel }: TechnologyIconListProps) {
  return (
    <ul className="flex flex-wrap gap-2" aria-label={ariaLabel}>
      {technologies.map((technology, index) => {
        const meta = getTechnologyMeta(technology)
        return (
          <li key={`${technology}-${index}`}>
            <span
              className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border/80 bg-secondary/40 text-foreground"
              role="img"
              aria-label={meta.label}
              title={meta.label}
            >
              <meta.Icon className="h-4 w-4" aria-hidden="true" />
              <span className="sr-only">{meta.label}</span>
            </span>
          </li>
        )
      })}
    </ul>
  )
}
