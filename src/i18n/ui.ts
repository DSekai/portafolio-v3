export const languages = {
  es: 'Español',
  en: 'English',
} as const

export type Lang = keyof typeof languages

export const defaultLang: Lang = 'es'

export const ui = {
  es: {
    'meta.title': 'Manuel Palta Caro — SekaiDev | Desarrollador Full Stack',
    'meta.description':
      'Portafolio de Manuel Palta Caro (SekaiDev), desarrollador de software full stack especializado en TypeScript, React, Node.js y bases de datos.',

    'nav.home': 'Inicio',
    'nav.about': 'Sobre mí',
    'nav.tech': 'Tecnologías',
    'nav.experience': 'Experiencia',
    'nav.projects': 'Proyectos',
    'nav.contact': 'Contacto',
    'nav.aria': 'Navegación principal',

    'header.github': 'GitHub',
    'header.linkedin': 'LinkedIn',
    'header.cv': 'Ver CV',
    'header.langSwitch': 'Switch to English',
    'header.langCode': 'EN',

    'hero.available': 'DISPONIBLE PARA NUEVOS PROYECTOS',
    'hero.role': 'Desarrollador de Software',
    'hero.bio':
      'Más que escribir código, construyo experiencias digitales con alma. Mi enfoque está en TypeScript, creando experiencias frontend y soluciones backend sólidas, junto a tecnologías de bases de datos. Lo que realmente me motiva es transformar ideas en soluciones que resuelvan problemas reales y aporten valor a las personas.',
    'hero.copyEmail': 'Copiar correo',
    'hero.copyEmailSuccess': '¡Copiado con éxito!',
    'hero.highCraft': 'HIGH CRAFT',
    'hero.craftsman': 'Software Craftsman • SekaiDev',
    'hero.techTitle': 'Tecnologías & Herramientas',
    'hero.cvTitle': 'Currículum Vitae',
    'hero.emailLabel': 'Email Directo',
    'hero.emailHint': '¿Tienes una propuesta o proyecto? Escríbeme directamente:',
    'hero.locationTag': 'Deep work · Night',
    'hero.avatarAlt': 'Manuel Palta Caro',

    'experience.title': 'Experiencia',
    'experience.subtitle': 'Trayectoria Técnica',

    'projects.title': 'Proyectos Destacados',
    'projects.subtitle': 'Soluciones con impacto real y arquitectura limpia',
    'projects.demo': 'Demo en vivo',
    'projects.source': 'Código fuente',

    'contact.kicker': '¿Creamos algo extraordinario?',
    'contact.title': '¿Listo para llevar tu visión al siguiente nivel?',
    'contact.subtitle':
      'Disponible para roles Full Stack, colaboraciones estratégicas o desarrollo de plataformas a medida.',
    'contact.cta': 'Contactar por Email',
    'contact.copy': 'Copiar',

    'footer.description':
      'Full Stack Developer — Crafting digital experiences with clean design and high-performance architecture.',
    'footer.rights': '© 2026 SEKAIDEV. All systems nominal.',

    'code.run': 'RUN',
    'code.running': 'RUNNING...',
    'code.output': 'Output:',
    'code.ready': '☕ ¡Café listo! (status: true)',
    'code.idle': '😴 En recarga de energía (status: false)',
    'code.statusOk': '[200 OK]',
    'code.statusIdle': '[304 IDLE]',
  },
  en: {
    'meta.title': 'Manuel Palta Caro — SekaiDev | Full Stack Developer',
    'meta.description':
      'Portfolio of Manuel Palta Caro (SekaiDev), a full stack software developer specialized in TypeScript, React, Node.js, and databases.',

    'nav.home': 'Home',
    'nav.about': 'About me',
    'nav.tech': 'Technologies',
    'nav.experience': 'Experience',
    'nav.projects': 'Projects',
    'nav.contact': 'Contact',
    'nav.aria': 'Main navigation',

    'header.github': 'GitHub',
    'header.linkedin': 'LinkedIn',
    'header.cv': 'View CV',
    'header.langSwitch': 'Cambiar a español',
    'header.langCode': 'ES',

    'hero.available': 'AVAILABLE FOR NEW PROJECTS',
    'hero.role': 'Software Developer',
    'hero.bio':
      "More than writing code, I build digital experiences with soul. My focus is on TypeScript, crafting frontend experiences and solid backend solutions, alongside database technologies. What truly motivates me is turning ideas into solutions that solve real problems and bring value to people.",
    'hero.copyEmail': 'Copy email',
    'hero.copyEmailSuccess': 'Copied successfully!',
    'hero.highCraft': 'HIGH CRAFT',
    'hero.craftsman': 'Software Craftsman • SekaiDev',
    'hero.techTitle': 'Technologies & Tools',
    'hero.cvTitle': 'Resume',
    'hero.emailLabel': 'Direct Email',
    'hero.emailHint': 'Got a proposal or a project? Write to me directly:',
    'hero.locationTag': 'Deep work · Night',
    'hero.avatarAlt': 'Manuel Palta Caro',

    'experience.title': 'Experience',
    'experience.subtitle': 'Technical Journey',

    'projects.title': 'Featured Projects',
    'projects.subtitle': 'Solutions with real impact and clean architecture',
    'projects.demo': 'Live demo',
    'projects.source': 'Source code',

    'contact.kicker': "Shall we build something extraordinary?",
    'contact.title': 'Ready to take your vision to the next level?',
    'contact.subtitle':
      'Available for Full Stack roles, strategic collaborations, or custom platform development.',
    'contact.cta': 'Contact via Email',
    'contact.copy': 'Copy',

    'footer.description':
      'Full Stack Developer — Crafting digital experiences with clean design and high-performance architecture.',
    'footer.rights': '© 2026 SEKAIDEV. All systems nominal.',

    'code.run': 'RUN',
    'code.running': 'RUNNING...',
    'code.output': 'Output:',
    'code.ready': '☕ Coffee ready! (status: true)',
    'code.idle': '😴 Recharging energy (status: false)',
    'code.statusOk': '[200 OK]',
    'code.statusIdle': '[304 IDLE]',
  },
} as const

export type UIKey = keyof (typeof ui)['es']
