import { useI18n } from '../i18n/I18nProvider'

function Features() {
  const { content } = useI18n()

  return (
    <section id="features" className="section" aria-labelledby="features-title">
      <h2 id="features-title">{content.features.title}</h2>
      <p className="section-copy">{content.features.copy}</p>

      <div className="card-grid three">
        {content.features.items.map((item) => (
          <article key={item.title} className="card">
            <h3>{item.title}</h3>
            <p>{item.copy}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Features
