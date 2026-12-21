import { useLanguage } from "../i18n/useLanguage";
import { useEffect } from "react";

export function useDocumentTitle(title: string) {
  const { t } = useLanguage();
  useEffect(() => {
    document.title = title;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", t.meta.description);
  }, [title, t.meta.description]);
}
