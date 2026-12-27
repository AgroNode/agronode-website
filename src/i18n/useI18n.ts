import { createContext, useContext } from 'react'
import type { Language, TranslationContent } from './translations'

type I18nContextValue = {
  language: Language
  content: TranslationContent
}

export const I18nContext = createContext<I18nContextValue | null>(null)

export const useI18n = () => {
  const context = useContext(I18nContext)
  if (!context) {
    throw new Error('useI18n must be used within I18nProvider')
  }
  return context
}
