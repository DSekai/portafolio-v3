import type { Lang } from '../i18n/ui'

type ProjectItem = {
  title: string
  description: string
  image: string
  imageAlt: string
  badge: string
  badgeClass: string
  tags: string[]
  highlightLast: boolean
  demo: string
  repoUrl: string
}

const projects: Record<Lang, ProjectItem[]> = {
  es: [
    {
      title: 'Demo spoty',
      description:
        'Solución e-commerce moderna y reactiva con carrito persistente, autenticación sin fricción y pasarela de pagos integrada con Stripe y webhooks robustos.',
      image: 'https://res.cloudinary.com/dac6mnjdh/image/upload/v1745616814/gl1afh3ygdqcgg5lx4gf.png',
      imageAlt: 'Aura Commerce System',
      badge: 'Astro // CSS',
      badgeClass: 'text-[#00F2FE]',
      tags: ['React.js', 'TypeScript', 'Astro'],
      highlightLast: true,
      demo: 'https://spotytest.netlify.app',
      repoUrl: 'https://github.com/DSekai/spotify-clone',
    },
    {
      title: 'Raizo Ecommerce',
      description:
        'Plantilla de comercio electrónico full stack con gestión de productos, comunicación en tiempo real mediante WebSockets y arquitectura basada en MERN.',
      image: 'https://res.cloudinary.com/dac6mnjdh/image/upload/v1702178574/ezamfxzhij8lpziqdi2l.png',
      imageAlt: 'Plantilla de página ecommerce.',
      badge: 'MERN STACK // REAL-TIME',
      badgeClass: 'text-[#EC4899]',
      tags: ['React.js', 'Node.js', 'TypeScript'],
      highlightLast: true,
      demo: 'https://spotytest.netlify.app',
      repoUrl: 'https://github.com/DSekai/spotify-clone',
    },
  ],
  en: [
    {
      title: 'Demo spoty',
      description:
        'A modern, reactive e-commerce solution with a persistent cart, frictionless authentication, and Stripe payment integration with robust webhooks.',
      image: 'https://res.cloudinary.com/dac6mnjdh/image/upload/v1745616814/gl1afh3ygdqcgg5lx4gf.png',
      imageAlt: 'Aura Commerce System',
      badge: 'Astro // CSS',
      badgeClass: 'text-[#00F2FE]',
      tags: ['React.js', 'TypeScript', 'Astro'],
      highlightLast: true,
      demo: 'https://spotytest.netlify.app',
      repoUrl: 'https://github.com/DSekai/spotify-clone',
    },
    {
      title: 'Raizo Ecommerce',
      description:
        'A full stack e-commerce template with product management, real-time communication via WebSockets, and a MERN-based architecture.',
      image: 'https://res.cloudinary.com/dac6mnjdh/image/upload/v1702178574/ezamfxzhij8lpziqdi2l.png',
      imageAlt: 'E-commerce page template.',
      badge: 'MERN STACK // REAL-TIME',
      badgeClass: 'text-[#EC4899]',
      tags: ['React.js', 'Node.js', 'TypeScript'],
      highlightLast: true,
      demo: 'https://spotytest.netlify.app',
      repoUrl: 'https://github.com/DSekai/spotify-clone',
    },
  ],
}

export const getProjects = (lang: Lang): ProjectItem[] => projects[lang]
