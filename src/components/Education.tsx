import { education, ui } from "../data";
import { useLang } from "../lang-context";
import Section from "./Section";

export default function Education() {
  const { lang } = useLang();

  return (
    <Section id="education" title={ui.nav.education[lang]}>
      <ol className="border-l-2 border-line">
        {education.map((item) => (
          <li key={item.school} className="relative pb-8 pl-6 last:pb-0">
            <span className="absolute top-1.5 -left-[7px] h-3 w-3 rounded-full bg-ai" />
            <p className="text-sm text-muted">{item.period}</p>
            <h3 className="text-lg font-bold">{item.school}</h3>
            <p className="font-bold text-ai">{item.course[lang]}</p>
            <p className="mt-1 max-w-2xl text-muted">{item.detail[lang]}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
