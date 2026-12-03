import { useCallback, useState } from "react";
import { useLanguage } from "../../i18n/useLanguage";
import leafMark from "../../assets/generated/leaf-heading-marker.webp";
import { SelectedWorkCard } from "./SelectedWorkCard";
import { SelectedWorkModal } from "./SelectedWorkModal";
import { showreels } from "../../data/showreels.data";
import type { MediaCategory, MediaItem } from "../../data/media";
import "./selected-works.css";

const visibleWorks = showreels.slice(0, 6);

export default function SelectedWorks() {
  const { t } = useLanguage();
  const copy = t.home.selectedWorks;
  const [active, setActive] = useState<MediaItem | null>(null);
  const categoryName = (category: MediaCategory) => copy.categories[category];
  const navigate = useCallback((direction: -1 | 1) => {
    setActive((current) => {
      if (!current) return current;
      const index = showreels.findIndex((clip) => clip.id === current.id);
      return showreels[
        (index + direction + showreels.length) % showreels.length
      ];
    });
  }, []);

  return (
    <section className="section selected-works" id="selected-works">
      <div className="selected-works__head">
        <div className="showcase-head">
          <img className="showcase-leaf" src={leafMark} alt="" />
          <div>
            <h2 className="showcase-title">{copy.title}</h2>
            <p className="showcase-subtitle">{copy.description}</p>
          </div>
        </div>
        <a className="showcase-link" href="#animation-showroom">
          {copy.viewAll} <span aria-hidden="true">↗</span>
        </a>
      </div>

      <div className="selected-works__grid">
        {visibleWorks.map((item) => (
          <SelectedWorkCard
            key={item.id}
            item={item}
            category={categoryName(item.category)}
            playLabel={copy.play}
            onOpen={() => setActive(item)}
          />
        ))}
      </div>

      <SelectedWorkModal
        item={active}
        onClose={() => setActive(null)}
        onNavigate={navigate}
        categoryLabel={active ? categoryName(active.category) : ""}
      />
    </section>
  );
}
