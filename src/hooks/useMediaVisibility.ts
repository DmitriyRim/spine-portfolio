import { useEffect, useState, type RefObject } from "react";

export function useMediaVisibility(
  ref: RefObject<HTMLElement>,
  decorative = false,
) {
  return useMediaState(ref, decorative).visible;
}

export function useMediaState(
  ref: RefObject<HTMLElement>,
  decorative: boolean,
) {
  const [state, setState] = useState({ visible: false, started: false });
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let inView = false;
    const update = () => {
      const modal = document.querySelector("dialog[open]");
      const reduced = decorative && motion.matches;
      const visible =
        inView &&
        !document.hidden &&
        (!modal || modal.contains(node)) &&
        !reduced;
      setState((previous) => {
        const started = visible || (previous.started && !reduced);
        return previous.visible === visible && previous.started === started
          ? previous
          : { visible, started };
      });
    };
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      update();
    });
    observer.observe(node);
    document.addEventListener("visibilitychange", update);
    document.addEventListener("portfolio:dialogchange", update, true);
    motion.addEventListener("change", update);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", update);
      document.removeEventListener("portfolio:dialogchange", update, true);
      motion.removeEventListener("change", update);
    };
  }, [ref, decorative]);
  return state;
}
