import Image from "next/image";
import Link from "next/link";
import type { Entry, Register } from "@/lib/content";
import Pill from "@/components/Pill";
import { CountUp, Reveal } from "@/components/motion";
import { getT } from "@/lib/i18n";

const display = {
  fontFamily: "var(--font-logo), var(--font-display)",
  fontWeight: 600,
  letterSpacing: "-0.05em",
  lineHeight: 0.95,
} as const;

/**
 * The detail page for a personal-portfolio project — the original portfolio
 * layout, used under /team/<member>/<slug>. Company case studies have their
 * own, richer layout at /portfolio/[slug].
 */
export default async function EntryDetail({
  entry,
  register,
  next,
  back,
  base,
}: {
  entry: Entry;
  register: Register;
  next: Entry;
  back: { href: string; label: string };
  base: string;
}) {
  const { t } = await getT();
  return (
    <article className="shell pt-8 sm:pt-12">
      <Link
        href={back.href}
        className="sounding trace inline-block"
        style={{ color: "var(--fg-soft)" }}
      >
        {back.label}
      </Link>

      <header className="mt-6 grid gap-x-16 gap-y-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,20rem)]">
        <div>
          <h1 style={{ ...display, fontSize: "clamp(2.5rem, 8vw, 6.5rem)" }}>
            {entry.name}
          </h1>
          <p
            className="prose mt-6"
            style={{ fontSize: "clamp(1.1rem, 2vw, 1.4rem)", color: "var(--fg)", maxWidth: "40ch" }}
          >
            {entry.line}
          </p>
        </div>

        <dl className="self-end" style={{ margin: 0 }}>
          {[
            { term: t.detail.year, detail: entry.year },
            { term: t.detail.role, detail: entry.role },
            { term: t.detail.area, detail: entry.sector ?? "" },
            { term: t.detail.context, detail: entry.client ?? "" },
            { term: t.detail.status, detail: entry.status ?? "" },
            // With sections, the stack sits in the sticky aside instead.
            { term: t.detail.builtWith, detail: entry.sections?.length ? "" : entry.stack.join(", ") },
          ].filter((row) => row.detail).map((row) => (
            <div
              key={row.term}
              className="flex gap-5 py-2.5"
              style={{ borderTop: "1px solid var(--rule)" }}
            >
              <dt className="sounding shrink-0" style={{ minWidth: "5.5rem" }}>
                {row.term}
              </dt>
              <dd className="ui text-[0.95rem]" style={{ margin: 0 }}>
                {row.detail}
              </dd>
            </div>
          ))}
        </dl>
      </header>

      {entry.links.length ? (
        <div className="mt-10 flex flex-wrap items-center gap-3">
          {entry.links.map((link, n) => (
            <Pill key={link.url} href={link.url} size="sm" arrow={n === 0} external>
              {link.label}
            </Pill>
          ))}
        </div>
      ) : null}

      {entry.image ? (
        <div
          className="relative mt-14 overflow-hidden"
          style={{ aspectRatio: "16 / 9", background: "var(--fill)" }}
        >
          <Image
            src={entry.image}
            alt={t.detail.mockupAlt(entry.name)}
            fill
            priority
            sizes="(max-width: 1400px) 100vw, 88rem"
            className="object-cover"
          />
        </div>
      ) : null}

      {entry.highlights?.length ? (
        <div
          className="mt-14 grid overflow-hidden sm:grid-cols-3"
          style={{ border: "1px solid var(--rule)", borderRadius: 10 }}
        >
          {entry.highlights.map((h, n) => (
            <Reveal key={h.label} delay={n * 0.08} className="p-7 sm:p-9">
              <div
                style={{ ...display, fontSize: "clamp(2.2rem, 4.4vw, 3.6rem)", color: "var(--accent-ink)" }}
              >
                <CountUp value={h.value} />
              </div>
              <p className="prose mt-3" style={{ fontSize: "0.98rem", maxWidth: "30ch" }}>
                {h.label}
              </p>
            </Reveal>
          ))}
        </div>
      ) : null}

      {entry.sections?.length ? (
        <div className="mt-20 grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,20rem)]">
          <ol style={{ listStyle: "none", margin: 0, padding: 0 }}>
            {entry.sections.map((sec, n) => (
              <Reveal
                as="li"
                key={sec.heading}
                className="grid gap-x-10 gap-y-3 py-8 first:pt-0 sm:grid-cols-[11rem_minmax(0,1fr)]"
              >
                <h2 className="sounding" style={{ color: "var(--accent-ink)", fontSize: "0.85rem" }}>
                  {String(n + 1).padStart(2, "0")} · {sec.heading}
                </h2>
                <p className="prose" style={{ fontSize: "clamp(1.02rem, 1.4vw, 1.15rem)", maxWidth: "62ch", margin: 0 }}>
                  {sec.body}
                </p>
              </Reveal>
            ))}
          </ol>
          <aside className="self-start lg:sticky lg:top-28">
            <span className="sounding">{t.detail.builtWith}</span>
            <ul className="mt-3 flex flex-wrap gap-2" style={{ listStyle: "none", margin: 0, padding: 0 }}>
              {entry.stack.map((t) => (
                <li
                  key={t}
                  className="ui rounded-full text-[0.85rem]"
                  style={{ border: "1px solid var(--rule)", padding: "0.35rem 0.85rem", color: "var(--fg-soft)" }}
                >
                  {t}
                </li>
              ))}
            </ul>
          </aside>
        </div>
      ) : null}

      {entry.body ? (
        <div className="mt-16 grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,20rem)]">
          <div className="prose" style={{ fontSize: "clamp(1.05rem, 1.5vw, 1.2rem)" }}>
            {entry.body.map((para, n) => (
              <p key={n} style={{ marginTop: n === 0 ? 0 : "1.15em" }}>
                {para}
              </p>
            ))}
          </div>

          {entry.facts ? (
            <dl className="self-start" style={{ margin: 0 }}>
              {entry.facts.map((fact) => (
                <div
                  key={fact.term}
                  className="py-3.5"
                  style={{ borderTop: "1px solid var(--rule)" }}
                >
                  <dt className="sounding">{fact.term}</dt>
                  <dd className="ui mt-1 text-[0.95rem]" style={{ margin: 0 }}>
                    {fact.detail}
                  </dd>
                </div>
              ))}
            </dl>
          ) : null}
        </div>
      ) : null}

      {entry.gallery?.length ? (
        <div className="mt-20">
          <h2
            className="ui mb-6 pb-3 text-[1.2rem] font-semibold"
            style={{ borderBottom: "1px solid var(--rule)" }}
          >
            {t.detail.screens}
          </h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:gap-7">
            {entry.gallery.map((src, n) => (
              <div
                key={src}
                className="relative overflow-hidden"
                style={{
                  aspectRatio: "16 / 10",
                  background: "var(--fill)",
                  border: "1px solid var(--rule)",
                }}
              >
                {/* Contained, not cropped: these are interface screens, and
                    cutting one in half hides the thing being shown. */}
                <Image
                  src={src}
                  alt={t.detail.screenAlt(entry.name, n + 1)}
                  fill
                  loading="lazy"
                  sizes="(max-width: 640px) 100vw, 44vw"
                  className="object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      ) : null}

      {/* Next in this register — none when it is the only one. */}
      {next.slug === entry.slug ? null : (
      <nav
        className="mt-24 pt-8"
        style={{ borderTop: "2px solid var(--fg)" }}
        aria-label={t.detail.nextAria}
      >
        <Link href={`${base}/${next.slug}`} className="group block">
          <span className="sounding">{t.detail.nextIn(register.title)}</span>
          <h2
            className="mt-3 transition-colors duration-300 group-hover:text-[var(--accent-ink)]"
            style={{ ...display, fontSize: "clamp(2rem, 6vw, 4.5rem)" }}
          >
            {next.name}
          </h2>
          <p className="prose mt-3" style={{ maxWidth: "48ch" }}>
            {next.line}
          </p>
        </Link>
      </nav>
      )}
    </article>
  );
}
