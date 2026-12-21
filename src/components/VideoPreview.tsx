import { useEffect, useRef, useState } from "react";
import { useMediaVisibility } from "../hooks/useMediaVisibility";

export function VideoPreview({
  src,
  className,
}: {
  src: string;
  className?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const visible = useMediaVisibility(ref, true);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const video = ref.current;
    if (!video || !visible || failed) return;
    void video.play().catch(() => {
      /* Autoplay can be disabled by the browser. */
    });
    return () => video.pause();
  }, [visible, failed, src]);
  return (
    <video
      ref={ref}
      className={className}
      style={failed ? { display: "none" } : undefined}
      src={src}
      muted
      loop
      playsInline
      preload="none"
      aria-hidden="true"
      onError={() => setFailed(true)}
    />
  );
}
