import type { Lang } from '../i18n/ui'

import JavaScript from '../components/icons/JavaScript.astro'
import TypeScript from '../components/icons/TypeScript.astro'
import ReactIcon from '../components/icons/React.astro'
import Node from '../components/icons/Node.astro'
import PostGre from '../components/icons/PostGre.astro'
import Next from '../components/icons/Next.astro'
import Mysql from '../components/icons/Mysql.astro'
import Tailwind from '../components/icons/Tailwind.astro'
import Python from '../components/icons/Python.astro'
import OpenCode from '../components/icons/OpenCode.astro'

type TechItem = {
  name: string
  label: string
  icon: any
}

const labelByLang: Record<Lang, { language: string; framework: string; database: string; styles: string; agent: string }> = {
  es: {
    language: 'Lenguaje',
    framework: 'Framework',
    database: 'Base de Datos',
    styles: 'Estilos',
    agent: 'Agente IA',
  },
  en: {
    language: 'Language',
    framework: 'Framework',
    database: 'Database',
    styles: 'Styling',
    agent: 'AI Agent',
  },
}

export const getTechStack = (lang: Lang): TechItem[] => {
  const l = labelByLang[lang]
  return [
    { name: 'JavaScript', label: l.language, icon: JavaScript },
    { name: 'TypeScript', label: l.language, icon: TypeScript },
    { name: 'Python', label: l.language, icon: Python },
    { name: 'React.js', label: l.framework, icon: ReactIcon },
    { name: 'Next.js', label: l.framework, icon: Next },
    { name: 'Node.js', label: 'Runtime', icon: Node },
    { name: 'PostgreSQL', label: l.database, icon: PostGre },
    { name: 'MySql', label: l.database, icon: Mysql },
    { name: 'Tailwind', label: l.styles, icon: Tailwind },
    { name: 'OpenCode', label: l.agent, icon: OpenCode },
  ]
}
