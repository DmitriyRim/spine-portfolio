import { useEffect, useRef, useState } from 'react'
import { useLanguage } from '../../i18n/useLanguage'
import leafMark from '../../assets/generated/leaf-mark.png'
import type { Showreel } from './showreels.data'

interface Props { item: Showreel | null; onClose: () => void; onNavigate: (direction: -1 | 1) => void; categoryLabel: string }

export function ShowreelModal({ item, onClose, onNavigate, categoryLabel }: Props) {
  const { language, t } = useLanguage()
  const copy = t.home.showreels
  const videoRef = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)
  const [failedId, setFailedId] = useState<string | null>(null)
  useEffect(() => {
    if (!item) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'ArrowLeft') onNavigate(-1)
      if (event.key === 'ArrowRight') onNavigate(1)
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [item, onClose, onNavigate])
  useEffect(() => {
    if (!item || !videoRef.current) return
    setPlaying(false)
    videoRef.current.load()
  }, [item])
  if (!item) return null
  const mediaFailed = failedId === item.id
  return (
    <div className="showreel-modal" role="presentation" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose() }}>
      <section className="showreel-modal__dialog" role="dialog" aria-modal="true" aria-labelledby="showreel-modal-title">
        <button className="showreel-modal__close" onClick={onClose} aria-label={copy.close}>×</button>
        <div className="showreel-modal__video">
          <video
            ref={videoRef}
            key={item.id}
            className={mediaFailed ? 'is-hidden' : undefined}
            src={item.fullVideo}
            poster={item.thumbnail}
            controls
            playsInline
            preload="metadata"
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onEnded={() => setPlaying(false)}
            onError={() => setFailedId(item.id)}
          />
          {mediaFailed && (
            <div className="showreel-modal__placeholder">
              <img src={leafMark} alt="" />
              <span className="showreel-modal__placeholder-title">{item.title[language]}</span>
              <span className="showreel-modal__placeholder-meta">{categoryLabel}</span>
            </div>
          )}
          {!playing && !mediaFailed && <button className="player-play" type="button" onClick={() => {
            const video = videoRef.current
            if (video) void video.play().catch(() => undefined)
          }} aria-label={copy.play} />}
        </div>
        <div className="showreel-modal__info">
          <div><span className="eyebrow">{categoryLabel}</span><h3 id="showreel-modal-title">{item.title[language]}</h3><p>{item.description[language]}</p></div>
          <div className="showreel-modal__nav">
            <button onClick={() => onNavigate(-1)} aria-label={copy.previous}>←</button>
            <button onClick={() => onNavigate(1)} aria-label={copy.next}>→</button>
          </div>
        </div>
        <div className="sr-only" aria-live="polite">{item.title[language]}</div>
      </section>
    </div>
  )
}
