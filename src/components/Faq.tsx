import { useI18n } from '../i18n/useI18n'

function Faq() {
  const { content } = useI18n()

  return (
    <section id="faq" className="section" aria-labelledby="faq-title">
      <h2 id="faq-title">{content.faq.title}</h2>
      <div className="card-grid two">
        {content.faq.items.map((item) => (
          <article key={item.question} className="card">
            <h3>{item.question}</h3>
            <p>{item.answer}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Faq
