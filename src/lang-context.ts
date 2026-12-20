// The language shown on the site, shared with every component.
import { createContext, useContext } from "react";
import type { Lang } from "./data";

export type LangValue = { lang: Lang; setLang: (lang: Lang) => void };

export const LangContext = createContext<LangValue | null>(null);

// Use this in any component: const { lang } = useLang();
export function useLang() {
  const value = useContext(LangContext);
  if (!value) throw new Error("useLang must be used inside <LangProvider>");
  return value;
}
