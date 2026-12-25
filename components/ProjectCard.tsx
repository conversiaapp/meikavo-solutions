import Image from "next/image";
import Link from "next/link";
import type { Entry } from "@/lib/content";
import { Reveal } from "./motion";
import { getT } from "@/lib/i18n";

/** "Client" or "Our product", from the part of the role before the dot. */
export function kindOf(entry: Entry) {
  return entry.role.split("·")[0].trim();
}

export function isOurs(entry: Entry) {
  // "Our product" in English, "Produk kami" in Indonesian.
  return /^(our|produk)/i.test(kindOf(entry));
}

/**
 * One project, as a framed screenshot with its name, client and sector
 * underneath. A project with no screenshot yet gets a typographic plate.
 * `tall` gives the frame more height, for the larger cells of a grid.
 */
export default async function ProjectCard({
  entry,
  href,
  tall = false,
  delay = 0,
  priority = false,
  badge,
  cta,
}: {
  entry: Entry;
  href: string;
  tall?: boolean;
  delay?: number;
  priority?: boolean;
  /** Overrides the "Client" / "Our product" label, e.g. "Personal". */
  badge?: string;
  cta?: string;
}) {
  const { t } = await getT();
  const ours = isOurs(entry);
  const soon = entry.status && /soon|progress|segera|pengembangan/i.test(entry.status);

  return (
    <Reveal delay={delay}>
      <Link href={href} className="lift group block">
        <div
          className={`relative overflow-hidden ${tall ? "aspect-[16/11] lg:aspect-auto lg:h-[34rem]" : "aspect-[16/11] lg:aspect-auto lg:h-[28rem]"}`}
          style={{ background: "var(--fill)", border: "1px solid var(--rule)", borderRadius: 6 }}
        >
          {entry.image ? (
            <Image
              src={entry.image}
              alt={`${entry.name} — ${entry.sector ?? "project"}`}
              fill
              priority={priority}
              sizes="(max-width: 1024px) 100vw, 60vw"
              className="object-cover object-left-top transition-transform duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
            />
          ) : (
            <div className="absolute inset-0 flex flex-col justify-between p-7 sm:p-10">
              <span className="sounding">{entry.sector}</span>
              <span
                style={{
                  fontFamily: "var(--font-logo), var(--font-display)",
                  fontWeight: 600,
                  fontSize: "clamp(2.4rem, 6vw, 5rem)",
                  letterSpacing: "-0.05em",
                  lineHeight: 0.95,
                  color: "var(--fg)",
                }}
              >
                {entry.name}
              </span>
              <span
                aria-hidden
                className="block h-[3px] w-16 origin-left transition-transform duration-700 group-hover:scale-x-[3]"
                style={{ background: "var(--accent-ink)" }}
              />
            </div>
          )}

          {/* A veil that lifts the "view case study" label in on hover. */}
          <span
            aria-hidden
            className="absolute inset-x-0 bottom-0 flex translate-y-full items-center justify-between px-5 py-4 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 group-focus-visible:translate-y-0"
            style={{ background: "var(--fg)", color: "var(--bg)" }}
          >
            <span className="ui text-[0.95rem] font-medium">{cta ?? t.card.viewCase}</span>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path d="M5 12h13M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>

          <span className="absolute top-3 left-3 flex gap-2">
            <span
              className="ui rounded-full px-3 py-1 text-[0.75rem] font-medium"
              style={{
                background: ours ? "var(--accent)" : "var(--bg)",
                color: ours ? "var(--on-accent)" : "var(--fg)",
                border: "1px solid var(--rule)",
              }}
            >
              {badge ?? (ours ? t.card.ourProduct : t.card.client)}
            </span>
            {soon ? (
              <span
                className="ui rounded-full px-3 py-1 text-[0.75rem] font-medium"
                style={{ background: "var(--fg)", color: "var(--bg)" }}
              >
                {entry.status}
              </span>
            ) : null}
          </span>
        </div>

        <div className="mt-5 flex items-baseline justify-between gap-5">
          <h3
            className="ui font-semibold transition-colors duration-300 group-hover:text-[var(--accent-ink)]"
            style={{ fontSize: "clamp(1.5rem, 2.4vw, 2.1rem)", letterSpacing: "-0.03em" }}
          >
            {entry.name}
          </h3>
          <span className="sounding shrink-0">{entry.year}</span>
        </div>
        <p className="prose mt-2.5" style={{ maxWidth: "56ch", fontSize: "1.02rem" }}>
          {entry.line}
        </p>
        <p className="sounding mt-3.5" style={{ color: "var(--fg)" }}>
          {entry.sector}
          {entry.client && !ours && !badge ? <span style={{ color: "var(--fg-faint)" }}>{"   ·   "}{entry.client}</span> : null}
        </p>
      </Link>
    </Reveal>
  );
}
