import { useLayoutEffect, useRef } from "react";
import { useLanguage } from "../../i18n/useLanguage";
import { WorkVideo } from "../WorkVideo";
import type { MediaItem } from "../../data/media";

interface Props {
  item: MediaItem | null;
  onClose: () => void;
  onNavigate: (direction: -1 | 1) => void;
  categoryLabel: string;
}

export function SelectedWorkModal({
  item,
  onClose,
  onNavigate,
  categoryLabel,
}: Props) {
  const { language, t } = useLanguage();
  const copy = t.home.selectedWorks;
  const ref = useRef<HTMLDialogElement>(null);
  const open = Boolean(item);
  useLayoutEffect(() => {
    const dialog = ref.current;
    if (!open || !dialog) return;
    const previousOverflow = document.body.style.overflow;
    const trigger = document.activeElement;
    dialog.showModal();
    document.dispatchEvent(new Event("portfolio:dialogchange"));
    dialog.querySelector("button")?.focus();
    document.body.style.overflow = "hidden";
    return () => {
      dialog.close();
      document.dispatchEvent(new Event("portfolio:dialogchange"));
      document.body.style.overflow = previousOverflow;
      if (trigger instanceof HTMLElement)
        trigger.focus({ preventScroll: true });
    };
  }, [open]);
  if (!item) return null;
  return (
    <dialog
      ref={ref}
      className="selected-work-modal"
      aria-labelledby="selected-work-modal-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      onKeyDown={(event) => {
        if (event.target instanceof HTMLVideoElement) return;
        if (event.key === "Tab") {
          const buttons = event.currentTarget.querySelectorAll("button");
          const first = buttons[0],
            last = buttons[buttons.length - 1];
          if (event.shiftKey && event.target === first) {
            event.preventDefault();
            last.focus();
          } else if (!event.shiftKey && event.target === last) {
            event.preventDefault();
            first.focus();
          }
        }
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          onNavigate(event.key === "ArrowLeft" ? -1 : 1);
        }
      }}
    >
      <section className="selected-work-modal__dialog" tabIndex={-1}>
        <button
          className="selected-work-modal__close"
          onClick={onClose}
          aria-label={copy.close}
        >
          ×
        </button>
        <div className="selected-work-modal__video">
          <WorkVideo key={item.id} item={item} />
        </div>
        <div className="selected-work-modal__info">
          <div>
            <span className="eyebrow">{categoryLabel}</span>
            <h3 id="selected-work-modal-title">{item.title[language]}</h3>
            {item.description && <p>{item.description[language]}</p>}
          </div>
          <div className="selected-work-modal__nav">
            <button onClick={() => onNavigate(-1)} aria-label={copy.previous}>
              ←
            </button>
            <button onClick={() => onNavigate(1)} aria-label={copy.next}>
              →
            </button>
          </div>
        </div>
        <div className="sr-only" aria-live="polite">
          {item.title[language]}
        </div>
      </section>
    </dialog>
  );
}
