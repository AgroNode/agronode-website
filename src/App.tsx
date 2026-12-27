import { Analytics } from '@vercel/analytics/react'
import Architecture from './components/Architecture'
import Faq from './components/Faq'
import Features from './components/Features'
import Footer from './components/Footer'
import Fosdem from './components/Fosdem'
import Hardware from './components/Hardware'
import Hero from './components/Hero'
import Navbar from './components/Navbar'
import OpenSource from './components/OpenSource'
import Roadmap from './components/Roadmap'
import Security from './components/Security'
import TechStack from './components/TechStack'
import TelemetryDemo from './components/TelemetryDemo'
import UseCases from './components/UseCases'
import WhatIs from './components/WhatIs'
import { useI18n } from './i18n/useI18n'

function App() {
  const { content } = useI18n()

  return (
    <>
      <a className="skip-link" href="#content">{content.nav.skip}</a>
      <Navbar />

      <main id="content">
        <Hero />
        <WhatIs />
        <Features />
        <Architecture />
        <UseCases />
        <TelemetryDemo />
        <Hardware />
        <Security />
        <TechStack />
        <OpenSource />
        <Roadmap />
        <Faq />
        <Fosdem />

        <section id="contributing" className="section" aria-labelledby="contributing-title">
          <h2 id="contributing-title">{content.contributing.title}</h2>
          <p className="section-copy">
            {content.contributing.copy}
          </p>
          <a className="button" href="https://github.com/AgroNode/agronode/blob/main/CONTRIBUTING.md" target="_blank" rel="noreferrer">
            {content.contributing.cta}
          </a>
        </section>
      </main>

      <Footer />

      <Analytics />
    </>
  )
}

export default App
