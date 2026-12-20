// The frame around every page: header on top, footer at the bottom.
import { useEffect } from "react";
import { Outlet, useLocation } from "react-router";
import Header from "./Header";
import Footer from "./Footer";
import { useLang } from "../lang-context";

export default function Layout() {
  const location = useLocation();
  const { lang } = useLang();

  // After every page change: jump to the #section in the URL, or to the top.
  useEffect(() => {
    if (location.hash) {
      const element = document.getElementById(location.hash.slice(1));
      if (element) {
        element.scrollIntoView();
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [location.key, location.hash]);

  return (
    <div lang={lang} className="flex min-h-screen flex-col">
      <Header />
      <main className="mx-auto w-full max-w-5xl flex-1 px-5">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
