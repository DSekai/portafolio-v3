import { ui, defaultLang, type Lang, type UIKey } from './ui'

export function getLangFromUrl(url: URL): Lang {
  const [, lang] = url.pathname.split('/')
  if (lang in ui) return lang as Lang
  return defaultLang
}

export function useTranslations(lang: Lang) {
  return function t(key: UIKey): string {
    return ui[lang][key] ?? ui[defaultLang][key]
  }
}

export function getLocalizedPath(pathname: string, lang: Lang): string {
  const clean = pathname.replace(/^\/en(?=\/|$)/, '') || '/'
  if (lang === 'en') return clean === '/' ? '/en/' : `/en${clean}`
  return clean
}

export function getSwitchLang(lang: Lang): Lang {
  return lang === 'es' ? 'en' : 'es'
}
