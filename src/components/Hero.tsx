import { useI18n } from '../i18n/useI18n'

function Hero() {
  const { content } = useI18n()
  const { hero, nav } = content

  return (
    <section id="top" className="section hero" aria-labelledby="hero-title">
      <div className="badge">{hero.badge}</div>
      <h1 id="hero-title">{hero.title}</h1>
      <p className="lead">{hero.lead}</p>

      <div className="hero-flow" role="group" aria-label={hero.flowAria}>
        {hero.flow.map((item, index) => (
          <div key={item} className="flow-step">
            <div className="flow-node">{item}</div>
            {index < hero.flow.length - 1 && <span className="flow-arrow" aria-hidden="true">↓</span>}
          </div>
        ))}
      </div>

      <div className="hero-actions">
        <a className="button" href="https://github.com/AgroNode/agronode" target="_blank" rel="noreferrer">
          {nav.github}
        </a>
        <a className="button secondary" href="#live-demo">
          {nav.demo}
        </a>
      </div>
    </section>
  )
}

export default Hero
