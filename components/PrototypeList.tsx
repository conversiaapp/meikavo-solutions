import Image from "next/image";
import Link from "next/link";
import type { Entry } from "@/lib/content";
import RailHint from "./RailHint";

/**
 * Prototypes as a dated rail, newest first. Adapted from the old hackathon
 * timeline (kept in draft/personal) without the personal placings list.
 */
export default function PrototypeList({
  entries,
  base = "/work",
}: {
  entries: Entry[];
  /** Where detail pages live, e.g. /team/marco. */
  base?: string;
}) {
  return (
    <>
    <ol className="rail rail-cards" style={{ listStyle: "none", margin: 0, padding: 0 }}>
      {entries.map((entry) => (
        <li key={entry.slug} className="md:[border-top:1px_solid_var(--rule)]">
          <Link
            href={`${base}/${entry.slug}`}
            className="group grid gap-x-10 gap-y-4 md:py-8 lg:grid-cols-[5rem_minmax(0,1fr)_minmax(0,18rem)] lg:py-10"
          >
            <div className="sounding lg:pt-2" style={{ fontSize: "0.9rem", color: "var(--fg)" }}>
              {entry.year}
            </div>

            <div>
              <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2">
                <h4
                  className="ui font-semibold transition-colors duration-300 group-hover:text-[var(--accent-ink)]"
                  style={{ fontSize: "clamp(1.3rem, 2.2vw, 1.8rem)", letterSpacing: "-0.03em" }}
                >
                  {entry.name}
                </h4>
                {entry.status ? (
                  <span
                    className="ui text-[0.72rem] font-medium"
                    style={{
                      background: "var(--accent)",
                      color: "var(--on-accent)",
                      padding: "0.22rem 0.55rem",
                      letterSpacing: "0.01em",
                    }}
                  >
                    {entry.status}
                  </span>
                ) : null}
              </div>
              <p className="prose mt-3" style={{ maxWidth: "50ch", fontSize: "1rem" }}>
                {entry.line}
              </p>
              <p className="sounding mt-4">{entry.stack.join("   ·   ")}</p>
            </div>

            {entry.image ? (
              <div
                className="relative order-first self-start overflow-hidden lg:order-none"
                style={{ aspectRatio: "16 / 10", background: "var(--fill)" }}
              >
                <Image
                  src={entry.image}
                  alt={`${entry.name} — project mockup`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 18rem"
                  className="object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                />
              </div>
            ) : null}
          </Link>
        </li>
      ))}
    </ol>
    {entries.length > 1 ? <RailHint /> : null}
    </>
  );
}
