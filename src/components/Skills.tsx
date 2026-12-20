// Skills as a grid of logo tiles, grouped by category.
// A solid dot means "used in projects", an empty dot means "learning now".
import { skills, ui } from "../data";
import { useLang } from "../lang-context";
import { Logo } from "./Icons";
import Section from "./Section";

export default function Skills() {
  const { lang } = useLang();

  return (
    <Section id="skills" title={ui.nav.skills[lang]}>
      {/* Legend */}
      <div className="mb-6 flex gap-5 text-sm text-muted">
        <span className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-ai" /> {ui.used[lang]}
        </span>
        <span className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full border-2 border-ai" /> {ui.learningNow[lang]}
        </span>
      </div>

      <div className="space-y-8">
        {skills.map((group) => (
          <div key={group.group.en}>
            <h3 className="mb-3 flex items-baseline gap-3 font-bold">
              {group.group[lang]}
              <span className="text-sm font-normal text-muted">{group.items.length}</span>
            </h3>
            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
              {group.items.map((skill) => (
                <li
                  key={skill.name}
                  className={`relative flex items-center gap-3 rounded-lg border p-3 ${
                    skill.level === "use" ? "border-line bg-paper" : "border-dashed border-line bg-mist"
                  }`}
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-mist text-ink">
                    <Logo name={skill.icon} label={skill.name} />
                  </span>
                  <span className="text-sm font-bold">{skill.name}</span>
                  <span
                    className={`absolute top-2 right-2 h-2 w-2 rounded-full ${
                      skill.level === "use" ? "bg-ai" : "border-2 border-ai"
                    }`}
                    title={skill.level === "use" ? ui.used[lang] : ui.learningNow[lang]}
                  />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
