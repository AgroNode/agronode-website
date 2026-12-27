import { Cpu, Leaf, Mic, Scale, Sprout, Thermometer, TowerControl } from 'lucide-react'
import { useI18n } from '../i18n/I18nProvider'

const groupIcons = {
  boards: Cpu,
  climate: Thermometer,
  precision: Leaf,
  soil: Sprout,
  weight: Scale,
  audio: Mic,
  edge: TowerControl,
}

function Hardware() {
  const { content } = useI18n()

  return (
    <section id="hardware" className="section" aria-labelledby="hardware-title">
      <h2 id="hardware-title">{content.hardware.title}</h2>
      <p className="section-copy">{content.hardware.copy}</p>

      <div className="card-grid hardware-grid">
        {content.hardware.groups.map((group) => {
          const Icon = groupIcons[group.key]
          return (
            <article key={group.key} className="card">
              <h3>
                <Icon size={16} /> {group.title}
              </h3>
              <ul>
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              {group.planned && <span className="tag">{content.roadmap.plannedTag}</span>}
            </article>
          )
        })}
      </div>
    </section>
  )
}

export default Hardware
