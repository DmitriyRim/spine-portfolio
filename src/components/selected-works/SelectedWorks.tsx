import { Icon } from "../Icon";
import { useCallback, useState } from "react";
import { useLanguage } from "../../i18n/useLanguage";
import { ShowcaseHeading } from "../ShowcaseHeading";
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
        <ShowcaseHeading
          icon="gallery"
          title={copy.title}
          description={copy.description}
        />
        <a className="showcase-link" href="#animation-showroom">
          {copy.viewAll} <Icon name="diagonal" size={14} />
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
