import type { Lang } from "./data";

// "2026-12-02" -> "Dec 2, 2026" or "2026年12月2日"
export function formatDate(date: string, lang: Lang) {
  return new Date(`${date}T00:00:00`).toLocaleDateString(lang === "ja" ? "ja-JP" : "en-US", {
    year: "numeric",
    month: lang === "ja" ? "long" : "short",
    day: "numeric",
  });
}
