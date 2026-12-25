"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { LANGS, type Lang } from "@/lib/dict";
import { useLang } from "./LangProvider";

/**
 * ID | EN. Stores the choice in a cookie for a year and re-renders the page
 * on the server in the new language — the URL stays the same.
 */
export default function LangToggle({ compact = false }: { compact?: boolean }) {
  const { lang, t } = useLang();
  const router = useRouter();
  const [pending, start] = useTransition();

  const choose = (next: Lang) => {
    if (next === lang) return;
    document.cookie = `lang=${next}; path=/; max-age=31536000; samesite=lax`;
    document.documentElement.lang = next;
    start(() => router.refresh());
  };

  return (
    <div
      role="group"
      aria-label={t.common.language}
      className={`ui flex shrink-0 items-center rounded-full p-1 font-semibold ${compact ? "text-[0.78rem]" : "text-[0.85rem]"}`}
      style={{ border: "1px solid var(--rule)", opacity: pending ? 0.6 : 1 }}
    >
      {[...LANGS].reverse().map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => choose(l)}
          aria-pressed={l === lang}
          className={`rounded-full uppercase transition-colors duration-300 ${compact ? "px-2 py-0.5" : "px-2.5 py-1"}`}
          style={{
            background: l === lang ? "var(--fg)" : "transparent",
            color: l === lang ? "var(--bg)" : "var(--fg-soft)",
          }}
        >
          {l}
        </button>
      ))}
    </div>
  );
}
