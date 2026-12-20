// My learning path, drawn like a Japanese train line map (路線図).
// Each topic is a station. The status of each station is worked out
// from `currentTopic` in data.ts, so you only change that one line.
import { currentTopic, learning, ui } from "../data";
import { useLang } from "../lang-context";
import Section from "./Section";

type Status = "done" | "now" | "next";

const stationStyle = {
  done: "border-ai bg-paper",
  now: "border-ai bg-ai",
  next: "border-line bg-paper",
};

export default function Learning() {
  const { lang } = useLang();

  // Position of the current topic. -1 means "not in the list" = all finished.
  const currentIndex = learning.findIndex((item) => item.topic === currentTopic);

  function getStatus(index: number): Status {
    if (currentIndex === -1 || index < currentIndex) return "done";
    if (index === currentIndex) return "now";
    return "next";
  }

  const statusText = { done: ui.done[lang], next: ui.next[lang] };

  return (
    <Section id="learning" title={ui.nav.learning[lang]}>
      <p className="mb-4 text-muted">{ui.learningText[lang]}</p>
      <p className="mb-8 inline-block rounded bg-ai px-3 py-1 text-sm font-bold text-paper">{ui.lineName[lang]}</p>

      <ol className="relative grid gap-8 md:grid-cols-6 md:gap-3">
        {/* The train line: vertical on phones, horizontal on computers */}
        <span className="absolute top-2 bottom-2 left-[9px] w-1.5 bg-ai md:top-[9px] md:right-0 md:bottom-auto md:left-0 md:h-1.5 md:w-auto" />

        {learning.map((item, index) => {
          const status = getStatus(index);
          return (
            <li key={item.topic} className="relative flex gap-5 md:flex-col md:items-center md:gap-3 md:text-center">
              <span className={`relative h-6 w-6 shrink-0 rounded-full border-4 ${stationStyle[status]}`} />
              <div>
                <p className={`font-bold ${status === "next" ? "text-muted" : ""}`}>{item.topic}</p>
                {status === "now" ? (
                  <p className="mt-1 inline-block rounded bg-shu px-2 py-0.5 text-xs font-bold text-paper">
                    {ui.here[lang]}
                  </p>
                ) : (
                  <p className="mt-1 text-xs text-muted">{statusText[status]}</p>
                )}
                <p className="mt-1 text-sm text-muted">{item.detail[lang]}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
