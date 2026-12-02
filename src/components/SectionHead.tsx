import type { ReactNode } from 'react'
import leafMark from '../assets/generated/leaf-mark.png'

interface SectionHeadProps {
  eyebrow: string
  title: string
  description?: string
  aside?: ReactNode
  titleId?: string
}

export function SectionHead({
  eyebrow,
  title,
  description,
  aside,
  titleId,
}: SectionHeadProps) {
  return (
    <div className="section-head">
      <div className="section-head-main">
        <div className="section-title-row">
          <img className="section-leaf" src={leafMark} alt="" />
          <h2 className="section-title" id={titleId}>{title}</h2>
          <span className="section-title-rule" aria-hidden="true" />
        </div>
        <span className="sr-only">{eyebrow}</span>
        {description ? (
          <p className="subtle section-description">{description}</p>
        ) : null}
      </div>
      {aside ? <div className="section-aside">{aside}</div> : null}
    </div>
  )
}
