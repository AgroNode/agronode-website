import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App.tsx'
import { I18nProvider } from './i18n/I18nProvider.tsx'
import { languagePath, languages, translations, type Language } from './i18n/translations.ts'

export const render = (language: Language) =>
  renderToString(
    <StrictMode>
      <I18nProvider language={language}>
        <App />
      </I18nProvider>
    </StrictMode>,
  )

export { languagePath, languages, translations }
