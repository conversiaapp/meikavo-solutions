import { cookies, headers } from "next/headers";
import { dict, type Dict, type Lang } from "./dict";

export type { Lang, Dict };
export const LANG_COOKIE = "lang";

/**
 * The reader's language: their choice from the nav toggle (a cookie), else
 * their browser's preference, else English. Reading the cookie makes every
 * public page render on request, which is what lets one URL serve both.
 */
export async function getLang(): Promise<Lang> {
  const chosen = (await cookies()).get(LANG_COOKIE)?.value;
  if (chosen === "en" || chosen === "id") return chosen;
  const accept = (await headers()).get("accept-language") ?? "";
  return /^\s*(id|in)\b/i.test(accept) ? "id" : "en";
}

/** The language and its dictionary, for a server component. */
export async function getT(): Promise<{ lang: Lang; t: Dict }> {
  const lang = await getLang();
  return { lang, t: dict[lang] };
}
