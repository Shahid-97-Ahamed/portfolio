import { useState } from "react";
import type { Lang } from "./data";
import Header from "./components/Header";
import Profile from "./components/Profile";
import About from "./components/About";
import Projects from "./components/Projects";
import Learning from "./components/Learning";
import Skills from "./components/Skills";
import History from "./components/History";
import Contact from "./components/Contact";

export default function App() {
  // The language shown on the page. Japanese first.
  const [lang, setLang] = useState<Lang>("ja");

  return (
    <div lang={lang}>
      <Header lang={lang} setLang={setLang} />
      <main className="mx-auto max-w-5xl px-5">
        <Profile lang={lang} />
        <About lang={lang} />
        <Projects lang={lang} />
        <Learning lang={lang} />
        <Skills lang={lang} />
        <History lang={lang} />
        <Contact lang={lang} />
      </main>
      <footer className="mt-20 border-t border-line py-8 text-center text-sm text-muted">
        © 2026 Ahamed Shahid
      </footer>
    </div>
  );
}
