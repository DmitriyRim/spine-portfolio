import { Link } from "react-router-dom";
import { Header } from "../components/Header";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import { useLanguage } from "../i18n/useLanguage";
import "./NotFoundPage.css";

export default function NotFoundPage() {
  const { t } = useLanguage();
  useDocumentTitle(t.meta.notFound);

  return (
    <>
      <div className="not-found-header">
        <Header />
      </div>
      <section className="section panel not-found">
        <div className="eyebrow">{t.notFound.eyebrow}</div>
        <h1>{t.notFound.title}</h1>
        <p className="subtle">{t.notFound.description}</p>
        <Link className="btn" to="/">
          {t.notFound.action}
        </Link>
      </section>
    </>
  );
}
