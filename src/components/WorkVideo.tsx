import { useEffect, useRef, useState } from "react";
import type { MediaItem } from "../data/media";
import { useLanguage } from "../i18n/useLanguage";
import { useMediaVisibility } from "../hooks/useMediaVisibility";

export function WorkVideo({
  item,
  className,
}: {
  item: MediaItem;
  className?: string;
}) {
  const { t, language } = useLanguage();
  const ref = useRef<HTMLVideoElement>(null);
  const visible = useMediaVisibility(ref);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    if (!visible) ref.current?.pause();
  }, [visible]);
  function play() {
    const video = ref.current;
    if (!video) return;
    if (failed) {
      setFailed(false);
      video.load();
    }
    video.focus({ preventScroll: true });
    void video.play().catch((error) => {
      if (error.name !== "AbortError") setFailed(true);
    });
  }
  return (
    <>
      <video
        className={className}
        ref={ref}
        controls
        playsInline
        preload="none"
        src={item.video}
        poster={item.poster}
        aria-label={item.title[language]}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => setFailed(true)}
      >
        {t.home.animationShowroom.videoUnsupported}
      </video>
      {failed ? (
        <div className="video-error" role="alert">
          {t.a11y.videoError}
          <button type="button" className="filter" onClick={play}>
            {t.a11y.retry}
          </button>
        </div>
      ) : (
        !playing && (
          <button
            className="player-play"
            type="button"
            onClick={play}
            aria-label={t.home.animationShowroom.playLabel}
          />
        )
      )}
    </>
  );
}
