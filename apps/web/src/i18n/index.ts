import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import ar from './locales/ar.json'
import en from './locales/en.json'

export const SUPPORTED_LANGUAGES = ['ar', 'en'] as const
export type SupportedLanguage = (typeof SUPPORTED_LANGUAGES)[number]

const RTL_LANGUAGES = new Set<SupportedLanguage>(['ar'])
const STORAGE_KEY = 'lng'

function syncDocumentLanguage(lng: string) {
  document.documentElement.lang = lng
  document.documentElement.dir = RTL_LANGUAGES.has(lng as SupportedLanguage) ? 'rtl' : 'ltr'
}

function getInitialLanguage(): SupportedLanguage {
  const stored = localStorage.getItem(STORAGE_KEY)
  if (stored && SUPPORTED_LANGUAGES.includes(stored as SupportedLanguage)) {
    return stored as SupportedLanguage
  }
  return 'ar'
}

i18n.use(initReactI18next).init({
  lng: getInitialLanguage(),
  fallbackLng: 'ar',
  supportedLngs: [...SUPPORTED_LANGUAGES],
  resources: {
    ar: { translation: ar },
    en: { translation: en },
  },
  interpolation: {
    escapeValue: false,
  },
})

i18n.on('languageChanged', (lng) => {
  localStorage.setItem(STORAGE_KEY, lng)
  syncDocumentLanguage(lng)
})

syncDocumentLanguage(i18n.language)

export default i18n
