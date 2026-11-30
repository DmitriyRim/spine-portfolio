import { useState } from 'react'
import frame1 from '../assets/generated/showroom-frame-1.jpg'
import frame2 from '../assets/generated/showroom-frame-2.jpg'
import frame3 from '../assets/generated/showroom-frame-3.jpg'
import frame4 from '../assets/generated/showroom-frame-4.jpg'
import frame5 from '../assets/generated/showroom-frame-5.jpg'
import frame6 from '../assets/generated/showroom-frame-6.jpg'
import frame7 from '../assets/generated/showroom-frame-7.jpg'
import frame8 from '../assets/generated/showroom-frame-8.jpg'
import { motionFrames } from '../data/portfolio'
import { useLanguage } from '../i18n/useLanguage'
import { SectionHead } from './SectionHead'
import './Showroom.css'

const frameImages = [frame1, frame2, frame3, frame4, frame5, frame6, frame7, frame8]

const filterKeys = ['all', 'idle', 'move', 'combat', 'fx'] as const

type FilterKey = (typeof filterKeys)[number]

export function Showroom() {
  const { language, t } = useLanguage()
  const [filter, setFilter] = useState<FilterKey>('all')

  const frames =
    filter === 'all'
      ? motionFrames
      : motionFrames.filter((frame) => frame.kind === filter)

  return (
    <section className="section showroom-section">
      <SectionHead
        eyebrow={t.home.showroom.eyebrow}
        title={t.home.showroom.title}
        description={t.home.showroom.description}
        aside={
          <div
            className="filters"
            role="group"
            aria-label={t.home.showroom.filtersLabel}
          >
            {filterKeys.map((key) => (
              <button
                key={key}
                type="button"
                className={filter === key ? 'filter active' : 'filter'}
                aria-pressed={filter === key}
                onClick={() => setFilter(key)}
              >
                {t.home.showroom.filters[key]}
              </button>
            ))}
          </div>
        }
      />

      <div className="showroom">
        <div className="motion-strip">
          {frames.map((frame) => {
            const frameIndex = motionFrames.findIndex((item) => item.id === frame.id)

            return (
              <div key={frame.id} className="motion-frame" role="img" aria-label={frame.label[language]}>
                <img src={frameImages[frameIndex]} alt="" loading="lazy" decoding="async" />
              </div>
            )
          })}
        </div>
        <p className="subtle showroom-caption">{t.home.showroom.caption}</p>
      </div>
    </section>
  )
}
