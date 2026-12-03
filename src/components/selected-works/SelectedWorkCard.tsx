import { useEffect, useRef, useState } from "react";
import { useLanguage } from "../../i18n/useLanguage";
import leafMark from "../../assets/generated/leaf-heading-marker.webp";
import type { MediaItem } from "../../data/media";

interface Props {
  item: MediaItem;
  category: string;
  onOpen: () => void;
  playLabel: string;
}

export function SelectedWorkCard({ item, category, onOpen, playLabel }: Props) {
  const { language } = useLanguage();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [visible, setVisible] = useState(false);
  const previewSrc = item.previewVideo ?? item.video;

  useEffect(() => {
    const node = videoRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { rootMargin: "100px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [previewSrc]);

  useEffect(() => {
    const node = videoRef.current;
    if (!node) return;
    if (visible) {
      void node.play().catch(() => undefined);
    } else {
      node.pause();
    }
  }, [visible]);

  return (
    <article className="selected-work-card">
      <button
        className="selected-work-card__media"
        onClick={onOpen}
        aria-label={`${playLabel}: ${item.title[language]}`}
      >
        <span className="selected-work-card__fallback" aria-hidden="true">
          <img src={leafMark} alt="" loading="lazy" />
        </span>
        {item.poster && (
          <img
            className="selected-work-card__poster"
            src={item.poster}
            alt=""
            loading="lazy"
            onError={(event) => {
              event.currentTarget.style.display = "none";
            }}
          />
        )}
        {previewSrc && (
          <video
            ref={videoRef}
            src={previewSrc}
            poster={item.poster}
            muted
            loop
            playsInline
            preload="none"
            aria-hidden="true"
          />
        )}
        <span className="selected-work-card__shade" aria-hidden="true" />
        <span className="selected-work-card__overlay">
          <span className="selected-work-card__text">
            <span className="selected-work-card__title">
              {item.title[language]}
            </span>
            {item.description && (
              <span className="selected-work-card__subtitle">
                {item.description[language]}
              </span>
            )}
          </span>
          <span className="selected-work-card__tag">{category}</span>
        </span>
      </button>
    </article>
  );
}
