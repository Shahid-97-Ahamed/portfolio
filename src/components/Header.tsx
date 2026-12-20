// Top bar. On computers the links are in one row.
// On phones and tablets they are inside a menu that opens with the ☰ button.
import { useState } from "react";
import { Link } from "react-router";
import { profile, ui } from "../data";
import { useLang } from "../lang-context";

const sections = ["about", "skills", "projects", "learning", "education", "experience", "blog", "video", "contact"] as const;

export default function Header() {
  const { lang, setLang } = useLang();
  const [open, setOpen] = useState(false);

  // Language switch, used in both the desktop bar and the phone menu
  const langSwitch = (
    <div className="flex overflow-hidden rounded border border-line text-sm">
      <button
        onClick={() => setLang("en")}
        className={lang === "en" ? "bg-ink px-3 py-1 text-paper" : "px-3 py-1 text-muted"}
        aria-pressed={lang === "en"}
      >
        EN
      </button>
      <button
        onClick={() => setLang("ja")}
        className={lang === "ja" ? "bg-ink px-3 py-1 text-paper" : "px-3 py-1 text-muted"}
        aria-pressed={lang === "ja"}
      >
        日本語
      </button>
    </div>
  );

  return (
    <header className="sticky top-0 z-20 border-b border-line bg-paper/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3">
        <Link to="/" className="font-bold" onClick={() => setOpen(false)}>
          {profile.nameEn}
        </Link>

        {/* Desktop links */}
        <nav className="hidden items-center gap-4 text-sm lg:flex">
          {sections.map((id) => (
            <Link key={id} to={`/#${id}`} className="text-muted hover:text-ai">
              {ui.nav[id][lang]}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          {langSwitch}
          <a href={profile.resume} target="_blank" rel="noreferrer" className="btn px-3 py-1.5 text-sm">
            {ui.viewResume[lang]}
          </a>
        </div>

        {/* Phone / tablet menu button */}
        <button
          onClick={() => setOpen(!open)}
          className="rounded border border-line px-3 py-1.5 text-sm lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
        >
          {open ? "✕" : "☰"} {ui.menu[lang]}
        </button>
      </div>

      {/* Phone / tablet menu */}
      {open && (
        <nav id="mobile-menu" className="border-t border-line bg-paper px-5 pb-5 lg:hidden">
          <ul className="grid grid-cols-2 gap-x-6 py-2 sm:grid-cols-3">
            {sections.map((id) => (
              <li key={id}>
                <Link
                  to={`/#${id}`}
                  onClick={() => setOpen(false)}
                  className="block border-b border-line py-3 text-ink hover:text-ai"
                >
                  {ui.nav[id][lang]}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-3 flex flex-wrap items-center gap-3">
            {langSwitch}
            <a href={profile.resume} target="_blank" rel="noreferrer" className="btn px-3 py-1.5 text-sm">
              {ui.viewResume[lang]}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
