import { useI18n } from '../i18n/useI18n'

function WhatIs() {
  const { content } = useI18n()

  return (
    <section id="what-is" className="section" aria-labelledby="what-is-title">
      <h2 id="what-is-title">{content.whatIs.title}</h2>
      <p className="section-copy">{content.whatIs.copy}</p>
      <ul className="inline-list" aria-label={content.whatIs.audienceAria}>
        {content.whatIs.audience.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  )
}

export default WhatIs
