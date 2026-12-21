import { Icon } from "./Icon";
import { lazy, Suspense, useEffect, useMemo, useRef, useState } from "react";
import { useLanguage } from "../i18n/useLanguage";
import { WorkVideo } from "./WorkVideo";
import { VideoPreview } from "./VideoPreview";
import { useMediaVisibility } from "../hooks/useMediaVisibility";
import { animationItems } from "../data/animations.data";
import type { MediaItem } from "../data/media";
import { ShowcaseHeading } from "./ShowcaseHeading";
import "./animation-showroom.css";

const ScarabPlayer = lazy(() => import("./ScarabPlayer"));

const filterOrder = [
  "all",
  "environment",
  "objects",
  "gameplay",
  "events",
  "character",
  "ui",
  "icons",
  "meta",
] as const;

type Filter = (typeof filterOrder)[number];
const filters = filterOrder.filter(
  (category) =>
    category === "all" ||
    animationItems.some((item) => item.category === category),
);

export default function AnimationShowroom() {
  const { language, t } = useLanguage();
  const copy = t.home.animationShowroom;
  const [activeFilter, setActiveFilter] = useState<Filter>("all");
  const [activeId, setActiveId] = useState<string | null>(null);
  const stage = useRef<HTMLDivElement>(null);
  const showScarab = useMediaVisibility(stage);
  const trackRef = useRef<HTMLDivElement>(null);
  const activeThumbRef = useRef<HTMLButtonElement>(null);

  const visibleItems = useMemo(
    () =>
      activeFilter === "all"
        ? animationItems
        : animationItems.filter((item) => item.category === activeFilter),
    [activeFilter],
  );

  const activeItem =
    visibleItems.find((item) => item.id === activeId) ?? visibleItems[0];

  useEffect(() => {
    const track = trackRef.current;
    const thumb = activeThumbRef.current;
    if (!track || !thumb) return;

    const centerSelection = () => {
      const offset =
        thumb.getBoundingClientRect().left - track.getBoundingClientRect().left;
      track.scrollTo({
        left:
          track.scrollLeft +
          offset -
          (track.clientWidth - thumb.offsetWidth) / 2,
      });
    };

    const observer = new ResizeObserver(centerSelection);
    observer.observe(track);
    return () => observer.disconnect();
  }, [activeItem, activeFilter]);

  const selectItem = (item: MediaItem) => {
    setActiveId(item.id);
  };

  const selectFilter = (filter: Filter) => {
    setActiveFilter(filter);
    setActiveId(null);
  };

  const step = (direction: -1 | 1) => {
    if (!activeItem || visibleItems.length === 0) return;
    const index = visibleItems.findIndex((item) => item.id === activeItem.id);
    selectItem(
      visibleItems[
        (index + direction + visibleItems.length) % visibleItems.length
      ],
    );
  };

  return (
    <section
      className="section animation-showroom"
      id="animation-showroom"
      aria-labelledby="showroom-title"
    >
      <div className="animation-showroom__layout">
        <div className="animation-showroom__aside">
          <ShowcaseHeading
            icon="reel"
            titleId="showroom-title"
            title={copy.title}
            description={copy.description}
          />

          <div
            className="filters animation-showroom__filters"
            role="group"
            aria-label={copy.filtersLabel}
          >
            {filters.map((filter) => (
              <button
                key={filter}
                type="button"
                className={activeFilter === filter ? "filter active" : "filter"}
                aria-pressed={activeFilter === filter}
                onClick={() => selectFilter(filter)}
              >
                {copy.filters[filter]}
              </button>
            ))}
          </div>
          <div ref={stage} className="scarab-player">
            {showScarab && (
              <Suspense fallback={null}>
                <ScarabPlayer />
              </Suspense>
            )}
          </div>
        </div>

        <div className="animation-showroom__main">
          {activeItem && (
            <>
              <div className="animation-showroom__player">
                <div
                  className="animation-showroom__player-bg"
                  style={{
                    backgroundImage: activeItem.poster
                      ? `url("${activeItem.poster}")`
                      : undefined,
                  }}
                  aria-hidden="true"
                />
                <WorkVideo
                  key={activeItem.id}
                  item={activeItem}
                  className="animation-showroom__video"
                />
              </div>

              <div className="animation-showroom__strip">
                <button
                  className="animation-showroom__arrow"
                  disabled={visibleItems.length < 2}
                  type="button"
                  onClick={() => step(-1)}
                  aria-label={copy.previousLabel}
                >
                  <Icon name="left" />
                </button>
                <div className="animation-showroom__thumbs" ref={trackRef}>
                  {visibleItems.map((item) => (
                    <button
                      key={item.id}
                      ref={
                        item.id === activeItem.id ? activeThumbRef : undefined
                      }
                      type="button"
                      className={
                        item.id === activeItem.id
                          ? "animation-showroom__thumb is-active"
                          : "animation-showroom__thumb"
                      }
                      aria-label={item.title[language]}
                      aria-pressed={item.id === activeItem.id}
                      onClick={() => selectItem(item)}
                    >
                      <span className="animation-showroom__thumb-fallback">
                        {item.title[language]}
                      </span>
                      {item.poster && (
                        <img
                          src={item.poster}
                          alt=""
                          loading="lazy"
                          onError={(event) => {
                            event.currentTarget.style.display = "none";
                          }}
                        />
                      )}
                      {item.previewVideo && (
                        <VideoPreview
                          className="animation-showroom__thumb-video"
                          src={item.previewVideo}
                        />
                      )}
                    </button>
                  ))}
                </div>
                <button
                  className="animation-showroom__arrow"
                  disabled={visibleItems.length < 2}
                  type="button"
                  onClick={() => step(1)}
                  aria-label={copy.nextLabel}
                >
                  <Icon name="right" />
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
