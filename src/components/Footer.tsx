import { Link } from "react-router";
import { profile, ui } from "../data";
import { useLang } from "../lang-context";
import SocialLinks from "./SocialLinks";

export default function Footer() {
  const { lang } = useLang();
  const links = ["about", "projects", "blog", "contact"] as const;

  return (
    <footer className="mt-24 border-t border-line bg-mist">
      <div className="mx-auto flex max-w-5xl flex-col gap-6 px-5 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-bold">{profile.nameEn}</p>
          <p className="text-sm text-muted">{profile.role[lang]}</p>
        </div>
        <nav className="flex flex-wrap gap-4 text-sm">
          {links.map((id) => (
            <Link key={id} to={`/#${id}`} className="text-muted hover:text-ai">
              {ui.nav[id][lang]}
            </Link>
          ))}
        </nav>
        <SocialLinks />
      </div>
      <p className="border-t border-line py-4 text-center text-sm text-muted">© 2026 {profile.nameEn}</p>
    </footer>
  );
}
