import { useLanguage } from "../i18n/useLanguage";
import type { Language } from "../i18n/translations";
import "./LanguageSwitcher.css";

const languages: Language[] = ["ru", "en"];

export function LanguageSwitcher() {
  const { language, setLanguage, t } = useLanguage();

  return (
    <div
      className="lang-switch"
      role="group"
      aria-label={t.header.languageLabel}
    >
      {languages.map((item) => (
        <button
          key={item}
          type="button"
          className={item === language ? "active" : undefined}
          aria-pressed={item === language}
          onClick={() => setLanguage(item)}
        >
          {item.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
