import { useLayoutEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { useLanguage } from "../i18n/useLanguage";
import { Footer } from "./Footer";
import "./Layout.css";

export function Layout() {
  const { t } = useLanguage();

  const { pathname, hash, key } = useLocation();
  useLayoutEffect(() => {
    const target = document.getElementById(hash.slice(1));
    if (target) target.scrollIntoView();
    else if (!hash) window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, hash, key]);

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
