/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        'surface-base': '#090A0F',
        'surface-card': '#12141A',
        'surface-card-hover': '#171A23',
        'surface-container': '#1e1f25',
        'surface-container-high': '#292a2f',
        'surface-container-highest': '#34343a',
        'surface-container-lowest': '#0d0e13',
        primary: '#4edea3',
        'primary-container': '#10b981',
        'on-primary': '#003824',
        'on-primary-container': '#00422b',
        secondary: '#dcfdff',
        'secondary-fixed': '#6ff6ff',
        'secondary-fixed-dim': '#00dce6',
        'text-primary': '#F8FAFC',
        'text-secondary': '#94A3B8',
        'text-muted': '#64748b',
        'border-glass': 'rgba(255, 255, 255, 0.08)',
        'border-glass-hover': 'rgba(78, 222, 163, 0.35)',
        'code-magenta': '#EC4899',
        'code-cyan': '#00F2FE',
        'error-container': '#93000a',
      },
      fontFamily: {
        sans: ['Geist', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
    },
  },
  plugins: [],
}
