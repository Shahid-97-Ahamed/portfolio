// Education and work, shown as tables like the 学歴・職歴 part of a 履歴書.
import type { Lang, Text } from "../data";
import { education, ui, work } from "../data";
import Section from "./Section";

function Table({ title, rows, lang }: { title: string; rows: { year: string; text: Text }[]; lang: Lang }) {
  return (
    <div>
      <h3 className="mb-3 font-bold">{title}</h3>
      <table className="w-full border-collapse border border-line text-left">
        <tbody>
          {rows.map((row) => (
            <tr key={row.year + row.text.en} className="border-b border-line">
              <th className="w-32 border-r border-line bg-mist px-3 py-3 align-top text-sm font-normal whitespace-nowrap text-muted">
                {row.year}
              </th>
              <td className="px-4 py-3 align-top">{row.text[lang]}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function History({ lang }: { lang: Lang }) {
  return (
    <Section id="history" title={ui.nav.history[lang]}>
      <div className="space-y-10">
        <Table title={ui.work[lang]} rows={work} lang={lang} />
        <Table title={ui.education[lang]} rows={education} lang={lang} />
      </div>
      {/* A 履歴書 always ends with 以上 on the right */}
      <p className="mt-3 text-right">{ui.end[lang]}</p>
    </Section>
  );
}
