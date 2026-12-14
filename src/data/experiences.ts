import type { Lang } from '../i18n/ui'

type ExperienceItem = {
  role: string
  company: string
  period: string
  meta: string
  description: string
  tags: string[]
  current: boolean
}

const experiences: Record<Lang, ExperienceItem[]> = {
  es: [
    {
      role: 'Desarrollador Backend',
      company: 'BarberHub • App de reservas para barberías',
      period: '2024',
      meta: 'No-Country - Argentina',
      description:
        'Participé en el desarrollo de una aplicación web para barberías, implementando funcionalidades para automatizar la reserva de citas y optimizar la gestión de servicios. Contribuí al desarrollo de herramientas para gestionar modificaciones e imprevistos en las reservas, facilitando la administración del negocio y mejorando la experiencia de los usuarios.',
      tags: ['Nest.js', 'PostgreSQL', 'React.js', 'TypeScript', 'Prisma'],
      current: true,
    },
    {
      role: 'Desarrollador Full Stack',
      company: 'HarryApp • ERP y gestión integral para restaurantes ',
      period: '2023',
      meta: 'Coltec SPA - Chile',
      description:
        'Colaboré en la creación de una aplicación orientada a restaurantes, integrando módulos para la gestión de menús, seguimiento de inventario y administración de personal. Esta solución contribuyó significativamente a optimizar los procesos internos del negocio.',
      tags: ['PHP', 'MySQL', 'JQuery', 'JavaScript'],
      current: false,
    },
  ],
  en: [
    {
      role: 'Backend Developer',
      company: 'No-Contry • BarberHub',
      period: '2024',
      meta: '01 // BACKEND & APIs',
      description:
        'I took part in building a web application for barbershops, implementing features to automate appointment booking and streamline service management. I contributed to tools for handling booking changes and unexpected issues, making business administration easier and improving the user experience.',
      tags: ['Nest.js', 'PostgreSQL', 'React.js', 'TypeScript', 'Prisma'],
      current: true,
    },
    {
      role: 'Full Stack Developer',
      company: 'Coltec SPA • HarryApp',
      period: '2023',
      meta: '02 // FULL STACK & PRODUCT',
      description:
        'I collaborated on building an application for restaurants, integrating modules for menu management, inventory tracking, and staff administration. This solution significantly helped optimize the business’s internal processes.',
      tags: ['PHP', 'MySQL', 'REST APIs'],
      current: false,
    },
  ],
}

export const getExperience = (lang: Lang): ExperienceItem[] => experiences[lang]
