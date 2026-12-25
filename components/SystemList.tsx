import Link from "next/link";
import type { Entry } from "@/lib/content";
import RailHint from "./RailHint";

/** Compact two-column records — these are internal tools, and the point
 *  is what each one carried, not how it looked. */
export default function SystemList({
  entries,
  base = "/work",
}: {
  entries: Entry[];
  /** Where detail pages live, e.g. /team/marco. */
  base?: string;
}) {
  return (
    <>
    <ul
      className="rail rail-cards rail-narrow grid gap-x-14 gap-y-0 md:grid-cols-2"
      style={{ listStyle: "none", margin: 0, padding: 0 }}
    >
      {entries.map((entry) => (
        <li key={entry.slug}>
          <Link
            href={`${base}/${entry.slug}`}
            className="group block md:py-6 md:[border-top:1px_solid_var(--rule)]"
          >
            <div className="flex items-baseline justify-between gap-5">
              <h3 className="ui text-[1.2rem] font-semibold transition-colors duration-300 group-hover:text-[var(--accent-ink)]">
                {entry.name}
              </h3>
              <span className="sounding shrink-0">{entry.year}</span>
            </div>
            <p className="prose mt-2" style={{ maxWidth: "44ch", fontSize: "0.975rem" }}>
              {entry.line}
            </p>
            <p className="sounding mt-3">{entry.stack.join("   ·   ")}</p>
          </Link>
        </li>
      ))}
    </ul>
    {entries.length > 1 ? <RailHint /> : null}
    </>
  );
}
