import type { Lang } from "../data";
import { profile, ui } from "../data";

type Props = {
  lang: Lang;
  setLang: (lang: Lang) => void;
};

export default function Header({ lang, setLang }: Props) {
  // Section ids and their labels
  const links = [
    { id: "about", label: ui.nav.about[lang] },
    { id: "projects", label: ui.nav.projects[lang] },
    { id: "learning", label: ui.nav.learning[lang] },
    { id: "skills", label: ui.nav.skills[lang] },
    { id: "history", label: ui.nav.history[lang] },
    { id: "contact", label: ui.nav.contact[lang] },
  ];

  return (
    <header className="sticky top-0 z-10 border-b border-line bg-paper/95 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-5 py-3">
        <a href="#top" className="font-bold">
          {profile.nameEn}
        </a>

        {/* Hidden on phones to keep the header short */}
        <nav className="hidden gap-5 text-sm md:flex">
          {links.map((link) => (
            <a key={link.id} href={`#${link.id}`} className="text-muted hover:text-ai">
              {link.label}
            </a>
          ))}
        </nav>

        {/* Language switch */}
        <div className="flex overflow-hidden rounded border border-line text-sm">
          <button
            onClick={() => setLang("ja")}
            className={lang === "ja" ? "bg-ink px-3 py-1 text-paper" : "px-3 py-1 text-muted"}
            aria-pressed={lang === "ja"}
          >
            日本語
          </button>
          <button
            onClick={() => setLang("en")}
            className={lang === "en" ? "bg-ink px-3 py-1 text-paper" : "px-3 py-1 text-muted"}
            aria-pressed={lang === "en"}
          >
            EN
          </button>
        </div>
      </div>
    </header>
  );
}
