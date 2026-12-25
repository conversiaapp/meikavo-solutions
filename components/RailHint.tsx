"use client";

import { useLang } from "./LangProvider";

/** The phone-only cue under a swipeable rail. */
export default function RailHint() {
  const { t } = useLang();
  return (
    <p className="sounding mt-3 flex items-center gap-2 md:hidden" aria-hidden>
      {t.common.swipe}
      <span style={{ color: "var(--accent-ink)" }}>→</span>
    </p>
  );
}
