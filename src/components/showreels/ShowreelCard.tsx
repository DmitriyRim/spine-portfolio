import { useEffect, useRef, useState } from 'react'
import { useLanguage } from '../../i18n/useLanguage'
import leafMark from '../../assets/generated/leaf-mark.png'
import type { Showreel } from './showreels.data'

interface Props { item: Showreel; category: string; onOpen: () => void; playLabel: string }

export function ShowreelCard({ item, category, onOpen, playLabel }: Props) {
  const { language } = useLanguage()
  const videoRef = useRef<HTMLVideoElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const node = videoRef.current
    if (!node || !item.previewVideo) return
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { rootMargin: '100px' })
    observer.observe(node)
    return () => observer.disconnect()
  }, [item.previewVideo])

  useEffect(() => {
    const node = videoRef.current
    if (!node) return
    if (visible) {
      void node.play().catch(() => undefined)
    } else {
      node.pause()
    }
  }, [visible])

  return (
    <article className="showreel-card">
      <button
        className="showreel-card__media"
        onClick={onOpen}
        aria-label={`${playLabel}: ${item.title[language]}`}
      >
        <span className="showreel-card__fallback" aria-hidden="true">
          <img src={leafMark} alt="" loading="lazy" />
        </span>
        <img
          className="showreel-card__poster"
          src={item.thumbnail}
          alt=""
          loading="lazy"
          onError={(event) => { event.currentTarget.style.display = 'none' }}
        />
        {item.previewVideo && (
          <video
            ref={videoRef}
            src={item.previewVideo}
            poster={item.thumbnail}
            muted
            loop
            playsInline
            preload="none"
            aria-hidden="true"
          />
        )}
        <span className="showreel-card__shade" aria-hidden="true" />
        <span className="player-play showreel-card__play" aria-hidden="true" />
        <span className="showreel-card__overlay">
          <span className="showreel-card__text">
            <span className="showreel-card__title">{item.title[language]}</span>
            <span className="showreel-card__subtitle">{item.description[language]}</span>
          </span>
          <span className="showreel-card__tag">{category}</span>
        </span>
      </button>
    </article>
  )
}
