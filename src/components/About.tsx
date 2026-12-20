import { about, ui } from "../data";
import { useLang } from "../lang-context";
import Section from "./Section";

export default function About() {
  const { lang } = useLang();
  const parts = [about.journey, about.work, about.hobbies];

  return (
    <Section id="about" title={ui.nav.about[lang]}>
      <div className="space-y-8">
        {parts.map((part) => (
          <div key={part.title.en}>
            <h3 className="mb-2 text-lg font-bold">{part.title[lang]}</h3>
            <p className="max-w-3xl text-muted">{part.text[lang]}</p>
          </div>
        ))}
      </div>

      <h3 className="mt-10 mb-3 font-bold">{ui.personality[lang]}</h3>
      <ul className="grid gap-px border border-line bg-line sm:grid-cols-4">
        {about.personality.map((word) => (
          <li key={word.en} className="bg-paper p-4 text-center font-bold">
            {word[lang]}
          </li>
        ))}
      </ul>
    </Section>
  );
}
