import { Menu, X } from 'lucide-react'
import { useState } from 'react'
import { languageNames, languagePath, languages } from '../i18n/translations'
import { useI18n } from '../i18n/useI18n'

const sections = [
  ['features', '#features'],
  ['architecture', '#architecture'],
  ['useCases', '#use-cases'],
  ['demo', '#live-demo'],
  ['hardware', '#hardware'],
  ['roadmap', '#roadmap'],
] as const

function Navbar() {
  const { content, language } = useI18n()
  const [open, setOpen] = useState(false)

  const handleNavigate = () => setOpen(false)

  return (
    <header className="navbar-wrap">
      <nav className="navbar" aria-label="AgroNode">
        <a href="#top" className="brand">
          AGRONODE
        </a>

        <button
          className="mobile-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="nav-links"
          aria-label="Menu"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>

        <div id="nav-links" className={`nav-links ${open ? 'open' : ''}`}>
          {sections.map(([key, href]) => (
            <a key={href} href={href} onClick={handleNavigate}>
              {content.nav[key]}
            </a>
          ))}
          <a
            className="button"
            href="https://github.com/AgroNode/agronode"
            target="_blank"
            rel="noreferrer"
            onClick={handleNavigate}
          >
            {content.nav.github}
          </a>
          <div className="lang-switch">
            {languages.map((code) => (
              <a
                key={code}
                className={`lang-btn ${code === language ? 'is-active' : ''}`}
                href={languagePath(code)}
                hrefLang={code}
                lang={code}
                aria-label={languageNames[code]}
                aria-current={code === language ? 'page' : undefined}
              >
                {code.toUpperCase()}
              </a>
            ))}
          </div>
        </div>
      </nav>
    </header>
  )
}

export default Navbar
