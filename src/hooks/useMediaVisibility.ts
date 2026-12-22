import { useEffect, useState, type RefObject } from "react";

export function useMediaVisibility(
  ref: RefObject<HTMLElement>,
  decorative = false,
) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let inView = false;
    const update = () => {
      const modal = document.querySelector("dialog[open]");
      setVisible(
        inView &&
          !document.hidden &&
          (!modal || modal.contains(node)) &&
          !(decorative && motion.matches),
      );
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
  return visible;
}
