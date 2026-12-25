"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useLang } from "./LangProvider";

/** What the cover announces for a given route. */
function labelFor(pathname: string, cover: Record<string, string>) {
  if (pathname === "/") return "MEIKAVO";
  // The last segment names the page: /portfolio/sasco-group → SASCO GROUP.
  const parts = pathname.split("/").filter(Boolean);
  if (parts.length === 1 && cover[parts[0]]) return cover[parts[0]];
  const last = parts.pop() ?? "";
  return last.replace(/-/g, " ").toUpperCase();
}

/**
 * The #333 panel that wipes away to reveal the page you just moved to —
 * the original's page transition, rebuilt for the App Router. It plays on
 * arrival rather than on click, since navigation here is instant.
 */
export default function PageCover() {
  const pathname = usePathname();
  const { t: dict } = useLang();
  const [run, setRun] = useState<{ key: string; label: string } | null>(null);
  const first = useRef(true);

  useEffect(() => {
    // Don't cover the very first paint — that would just be a loading screen.
    if (first.current) {
      first.current = false;
      return;
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    setRun({ key: pathname, label: labelFor(pathname, dict.cover) });
    const t = setTimeout(() => setRun(null), 900);
    return () => clearTimeout(t);
  }, [pathname]);

  if (!run) return null;

  return (
    <div key={run.key} className="page-cover" aria-hidden>
      <span
        className="expanded px-5 text-center"
        style={{ fontSize: "clamp(1.75rem, 6vw, 4rem)" }}
      >
        {run.label}
      </span>
    </div>
  );
}
