import { useEffect, useMemo, useRef, useState } from "react";
import { useLanguage } from "../i18n/useLanguage";
import leafMark from "../assets/generated/leaf-heading-marker.webp";
import { animationItems } from "../data/animations.data";
import type { MediaItem } from "../data/media";
import "./animation-showroom.css";

const filters = [
  "all",
  "environment",
  "objects",
  "gameplay",
  "events",
  "character",
  "ui",
  "icons",
  "meta"
] as const;

type Filter = (typeof filters)[number];

function ThumbPreview({ item }: { item: MediaItem }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [visible, setVisible] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const node = videoRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { rootMargin: "100px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const node = videoRef.current;
    if (!node) return;
    if (visible) {
      void node.play().catch(() => undefined);
    } else {
      node.pause();
    }
  }, [visible]);

  if (failed) return null;

  return (
    <video
      ref={videoRef}
      className="animation-showroom__thumb-video"
      src={item.previewVideo ?? item.video}
      poster={item.poster}
      muted
      loop
      playsInline
      preload="none"
      aria-hidden="true"
      onError={() => setFailed(true)}
    />
  );
}

export default function AnimationShowroom() {
  const { language, t } = useLanguage();
  const copy = t.home.animationShowroom;
  const [activeFilter, setActiveFilter] = useState<Filter>("all");
  const [activeId, setActiveId] = useState(animationItems[0]?.id ?? "");
  const [playing, setPlaying] = useState(false);
  const [failedId, setFailedId] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const visibleItems = useMemo(
    () =>
      activeFilter === "all"
        ? animationItems
        : animationItems.filter((item) => item.category === activeFilter),
    [activeFilter],
  );

  const activeItem =
    visibleItems.find((item) => item.id === activeId) ?? visibleItems[0];
  const mediaFailed = !!activeItem && failedId === activeItem.id;

  const selectItem = (item: MediaItem) => {
    setActiveId(item.id);
    setPlaying(false);
  };

  const selectFilter = (filter: Filter) => {
    const nextItems =
      filter === "all"
        ? animationItems
        : animationItems.filter((item) => item.category === filter);
    setActiveFilter(filter);
    setActiveId(nextItems[0]?.id ?? "");
    setPlaying(false);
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
          <div className="showcase-head">
            <img className="showcase-leaf" src={leafMark} alt="" />
            <div>
              <h2 className="showcase-title" id="showroom-title">
                {copy.title}
              </h2>
              <p className="showcase-subtitle">{copy.description}</p>
            </div>
          </div>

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
                <video
                  key={activeItem.id}
                  ref={videoRef}
                  className={
                    mediaFailed
                      ? "animation-showroom__video is-hidden"
                      : "animation-showroom__video"
                  }
                  src={activeItem.video}
                  poster={activeItem.poster}
                  controls
                  playsInline
                  preload="none"
                  aria-label={activeItem.title[language]}
                  onPlay={() => setPlaying(true)}
                  onPause={() => setPlaying(false)}
                  onEnded={() => setPlaying(false)}
                  onError={() => setFailedId(activeItem.id)}
                >
                  {copy.videoUnsupported}
                </video>
                {mediaFailed && (
                  <span className="animation-showroom__placeholder">
                    <img src={leafMark} alt="" />
                    <span className="animation-showroom__placeholder-title">
                      {activeItem.title[language]}
                    </span>
                    {activeItem.project && (
                      <span className="animation-showroom__placeholder-meta">
                        {activeItem.project[language]}
                      </span>
                    )}
                  </span>
                )}
                {!playing && !mediaFailed && (
                  <button
                    className="player-play"
                    type="button"
                    onClick={() => {
                      const video = videoRef.current;
                      if (video) void video.play().catch(() => undefined);
                    }}
                    aria-label={copy.playLabel}
                  />
                )}
              </div>

              <div className="animation-showroom__strip">
                <button
                  className="animation-showroom__arrow"
                  type="button"
                  onClick={() => step(-1)}
                  aria-label={copy.previousLabel}
                >
                  ←
                </button>
                <div className="animation-showroom__thumbs">
                  {visibleItems.map((item) => (
                    <button
                      key={item.id}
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
                      <ThumbPreview item={item} />
                    </button>
                  ))}
                </div>
                <button
                  className="animation-showroom__arrow"
                  type="button"
                  onClick={() => step(1)}
                  aria-label={copy.nextLabel}
                >
                  →
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
