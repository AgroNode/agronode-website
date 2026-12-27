import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { I18nProvider } from './i18n/I18nProvider.tsx'
import { languageFromPath } from './i18n/translations.ts'

const root = document.getElementById('root')!
const language = languageFromPath(window.location.pathname)

const app = (
  <StrictMode>
    <I18nProvider language={language}>
      <App />
    </I18nProvider>
  </StrictMode>
)

// Production pages are prerendered (scripts/prerender.mjs); the dev server sends an empty root.
if (root.firstElementChild) {
  hydrateRoot(root, app)
} else {
  document.documentElement.lang = language
  createRoot(root).render(app)
}
