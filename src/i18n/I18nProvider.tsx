import { useMemo, type ReactNode } from 'react'
import { translations, type Language } from './translations'
import { I18nContext } from './useI18n'

type Props = {
  language: Language
  children: ReactNode
}

export function I18nProvider({ language, children }: Props) {
  const value = useMemo(() => ({ language, content: translations[language] }), [language])

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}
