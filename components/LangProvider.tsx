"use client";

import { createContext, useContext } from "react";
import { dict, type Dict, type Lang } from "@/lib/dict";

const Ctx = createContext<{ lang: Lang; t: Dict }>({ lang: "en", t: dict.en });

/** Hands the server's language choice to client components. */
export default function LangProvider({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return <Ctx.Provider value={{ lang, t: dict[lang] }}>{children}</Ctx.Provider>;
}

export function useLang() {
  return useContext(Ctx);
}
