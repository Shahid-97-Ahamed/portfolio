import type { Lang } from "../data";
import { skills, ui } from "../data";
import Section from "./Section";

export default function Skills({ lang }: { lang: Lang }) {
  return (
    <Section id="skills" title={ui.nav.skills[lang]}>
      <dl className="border-t border-line">
        {skills.map((skill) => (
          <div key={skill.group.en} className="grid gap-2 border-b border-line py-4 sm:grid-cols-[10rem_1fr]">
            <dt className="font-bold">{skill.group[lang]}</dt>
            <dd className="flex flex-wrap gap-x-5 gap-y-1">
              {skill.items.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
