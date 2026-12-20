// Work history as a table, like the 職歴 part of a 履歴書.
import { ui, work } from "../data";
import { useLang } from "../lang-context";
import Section from "./Section";

export default function Experience() {
  const { lang } = useLang();

  return (
    <Section id="experience" title={ui.nav.experience[lang]}>
      <div className="border border-line">
        {work.map((job) => (
          <div key={job.company} className="grid border-b border-line last:border-b-0 sm:grid-cols-[9rem_1fr]">
            <div className="border-b border-line bg-mist px-4 py-2 text-sm text-muted sm:border-r sm:border-b-0 sm:py-4">
              {job.period}
            </div>
            <div className="px-4 py-4">
              <h3 className="font-bold">
                {job.company} <span className="font-normal text-muted">· {job.role[lang]}</span>
              </h3>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-muted">
                {job.points.map((point) => (
                  <li key={point.en}>{point[lang]}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
      {/* A 履歴書 always ends with 以上 on the right */}
      <p className="mt-3 text-right">以上</p>
    </Section>
  );
}
