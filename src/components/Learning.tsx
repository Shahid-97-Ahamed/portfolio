// My learning path, drawn like a Japanese train line map (路線図).
// Each topic is a station. The station I'm learning now shows "現在地".
import type { Lang } from "../data";
import { learning, ui } from "../data";
import Section from "./Section";

// Circle style for each status
const stationStyle = {
  done: "border-ai bg-paper",
  now: "border-ai bg-ai",
  next: "border-line bg-paper",
};

export default function Learning({ lang }: { lang: Lang }) {
  return (
    <Section id="learning" title={ui.nav.learning[lang]}>
      <p className="mb-8 inline-block rounded bg-ai px-3 py-1 text-sm font-bold text-paper">
        {ui.lineName[lang]}
      </p>

      <ol className="relative grid gap-8 md:grid-cols-6 md:gap-3">
        {/* The train line: vertical on phones, horizontal on computers */}
        <span className="absolute top-2 bottom-2 left-[9px] w-1.5 bg-ai md:top-[9px] md:right-0 md:bottom-auto md:left-0 md:h-1.5 md:w-auto" />

        {learning.map((item) => (
          <li key={item.topic} className="relative flex gap-5 md:flex-col md:items-center md:gap-3 md:text-center">
            <span className={`relative h-6 w-6 shrink-0 rounded-full border-4 ${stationStyle[item.status]}`} />

            <div>
              <p className={`font-bold ${item.status === "next" ? "text-muted" : ""}`}>{item.topic}</p>
              {item.status === "now" ? (
                <p className="mt-1 inline-block rounded bg-shu px-2 py-0.5 text-xs font-bold text-paper">
                  {ui.here[lang]}
                </p>
              ) : (
                <p className="mt-1 text-xs text-muted">{ui.status[item.status][lang]}</p>
              )}
              <p className="mt-1 text-sm text-muted">{item.detail[lang]}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
