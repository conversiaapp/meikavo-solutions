"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useLang } from "@/components/LangProvider";

/** Shown inside the site chrome when a page throws while rendering. */
export default function SiteError({
  error,
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  const { t } = useLang();

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="shell pt-16 pb-24 sm:pt-24">
      <p className="ui flex items-center gap-3 text-[0.9rem]" style={{ color: "var(--accent-ink)" }}>
        <span aria-hidden className="inline-block h-px w-8" style={{ background: "currentColor" }} />
        {t.error.eyebrow}
      </p>
      <h1
        className="mt-6"
        style={{
          fontFamily: "var(--font-logo), var(--font-display)",
          fontWeight: 600,
          fontSize: "clamp(2.4rem, 8vw, 6rem)",
          letterSpacing: "-0.045em",
          lineHeight: 0.98,
          maxWidth: "14ch",
        }}
      >
        {t.error.title}
        <span style={{ color: "var(--accent-ink)" }}>.</span>
      </h1>
      <p className="prose mt-7" style={{ maxWidth: "46ch", fontSize: "1.1rem" }}>
        {t.error.body}
      </p>
      <div className="mt-10 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => retry()}
          className="ui rounded-full px-6 py-3 text-[0.95rem] font-medium"
          style={{ background: "var(--accent)", color: "#000", border: "1.5px solid var(--fg)" }}
        >
          {t.error.retry}
        </button>
        <Link
          href="/"
          className="ui rounded-full px-6 py-3 text-[0.95rem] font-medium"
          style={{ border: "1.5px solid var(--fg)" }}
        >
          {t.error.home}
        </Link>
      </div>
      {error.digest && (
        <p className="sounding mt-10">
          {t.error.code}: {error.digest}
        </p>
      )}
    </div>
  );
}
