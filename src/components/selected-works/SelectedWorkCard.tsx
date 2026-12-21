import { VideoPreview } from "../VideoPreview";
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
  return (
    <article className="selected-work-card">
      <button
        className="selected-work-card__media"
        onClick={onOpen}
        aria-description={playLabel}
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
        {item.previewVideo && <VideoPreview src={item.previewVideo} />}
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
          <span className="selected-work-card__tag">
            <span>{category}</span>
          </span>
        </span>
      </button>
    </article>
  );
}
