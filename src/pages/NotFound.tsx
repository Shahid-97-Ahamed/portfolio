import { Link } from "react-router";
import { ui } from "../data";
import { useLang } from "../lang-context";

export default function NotFound() {
  const { lang } = useLang();
  return (
    <div className="py-24 text-center">
      <p className="text-6xl font-bold text-ai">404</p>
      <h1 className="mt-4 text-2xl font-bold">{ui.notFound[lang]}</h1>
      <Link to="/" className="btn mt-6">
        {ui.home[lang]}
      </Link>
    </div>
  );
}
