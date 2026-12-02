import { useCallback, useState } from 'react'
import { useLanguage } from '../../i18n/useLanguage'
import leafMark from '../../assets/generated/leaf-mark.png'
import { ShowreelCard } from './ShowreelCard'
import { ShowreelModal } from './ShowreelModal'
import {
  showreels,
  type Showreel,
  type ShowreelCategory,
} from './showreels.data'
import './showreels.css'

const visibleShowreels = showreels.slice(0, 3)

export default function Showreels() {
  const { t } = useLanguage()
  const copy = t.home.selectedWorks
  const showreelCopy = t.home.showreels
  const [active, setActive] = useState<Showreel | null>(null)
  const categoryName = (category: ShowreelCategory) => showreelCopy.categories[category]
  const navigate = useCallback((direction: -1 | 1) => {
    setActive((current) => {
      if (!current) return current
      const index = showreels.findIndex((clip) => clip.id === current.id)
      return showreels[(index + direction + showreels.length) % showreels.length]
    })
  }, [])

  return (
    <section className="section selected-works" id="showreels">
      <div className="selected-works__head">
        <div className="showcase-head">
          <img className="showcase-leaf" src={leafMark} alt="" />
          <div>
            <h2 className="showcase-title">{copy.title}</h2>
            <p className="showcase-subtitle">{copy.description}</p>
          </div>
        </div>
        <a className="showcase-link" href="#solo-animations">
          {copy.viewAll} <span aria-hidden="true">↗</span>
        </a>
      </div>

      <div className="selected-works__grid">
        {visibleShowreels.map((item) => (
          <ShowreelCard
            key={item.id}
            item={item}
            category={categoryName(item.category)}
            playLabel={showreelCopy.play}
            onOpen={() => setActive(item)}
          />
        ))}
      </div>

      <ShowreelModal
        item={active}
        onClose={() => setActive(null)}
        onNavigate={navigate}
        categoryLabel={active ? categoryName(active.category) : ''}
      />
    </section>
  )
}
