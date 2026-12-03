import { Outlet } from "react-router-dom";
import { useLanguage } from "../i18n/useLanguage";
import { Footer } from "./Footer";
import "./Layout.css";

export function Layout() {
  const { t } = useLanguage();

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main">
        {t.a11y.skip}
      </a>
      <main id="main">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
