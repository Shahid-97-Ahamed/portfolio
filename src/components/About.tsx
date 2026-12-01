import type { Lang } from "../data";
import { about, ui } from "../data";
import Section from "./Section";

export default function About({ lang }: { lang: Lang }) {
  return (
    <Section id="about" title={ui.nav.about[lang]}>
      <p className="max-w-3xl">{about.text[lang]}</p>

      <h3 className="mt-8 mb-3 font-bold">{ui.strengths[lang]}</h3>
      <div className="grid gap-px border border-line bg-line sm:grid-cols-3">
        {about.strengths.map((item) => (
          <div key={item.title.en} className="bg-paper p-5">
            <p className="font-bold">{item.title[lang]}</p>
            <p className="mt-2 text-sm text-muted">{item.text[lang]}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
