import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Pill from "@/components/Pill";
import { CountUp, DrawLine, Reveal } from "@/components/motion";
import { isOurs } from "@/components/ProjectCard";
import { getCompanyRegisters } from "@/lib/queries";
import { getT, type Lang } from "@/lib/i18n";
import { lRegister } from "@/lib/localize";

function find(slug: string, lang: Lang) {
  const registers = getCompanyRegisters().map((r) => lRegister(r, lang));
  const flat = registers.flatMap((r) => r.entries.map((e) => ({ entry: e, register: r })));
  const i = flat.findIndex((x) => x.entry.slug === slug);
  if (i < 0) return null;
  return { ...flat[i], next: flat[(i + 1) % flat.length].entry };
}

export function generateStaticParams() {
  return getCompanyRegisters().flatMap((r) => r.entries.map((e) => ({ slug: e.slug })));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const { lang, t } = await getT();
  const found = find(slug, lang);
  if (!found) return {};
  const { entry } = found;
  return {
    title: t.caseStudy.metaTitle(entry.name),
    alternates: { canonical: `/portfolio/${entry.slug}` },
    description: entry.line,
    openGraph: {
      title: `${entry.name} — Meikavo Solutions`,
      description: entry.line,
      images: entry.image ? [entry.image] : undefined,
    },
  };
}

const display = {
  fontFamily: "var(--font-logo), var(--font-display)",
  fontWeight: 600,
  letterSpacing: "-0.05em",
} as const;

export default async function CaseStudy({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const { lang, t } = await getT();
  const found = find(slug, lang);
  if (!found) notFound();
  const { entry, register, next } = found;
  const ours = isOurs(entry);
  const live = entry.links[0];

  const meta = [
    { term: ours ? t.caseStudy.owner : t.caseStudy.client, detail: ours ? "Meikavo Solutions" : entry.client ?? entry.name },
    { term: t.caseStudy.sector, detail: entry.sector },
    { term: t.caseStudy.year, detail: entry.year },
    { term: t.caseStudy.status, detail: entry.status },
  ].filter((m) => m.detail);

  // The gallery repeats the cover as its first frame; skip it there.
  const gallery = (entry.gallery ?? []).filter((src) => src !== entry.image);

  return (
    <article>
      <header className="shell pt-8 sm:pt-12">
        <Reveal y={12}>
          <nav className="sounding flex items-center gap-2" aria-label={t.caseStudy.breadcrumb} style={{ fontSize: "0.85rem" }}>
            <Link href="/portfolio" className="trace" style={{ color: "var(--fg-soft)" }}>
              {t.nav.portfolio}
            </Link>
            <span aria-hidden>/</span>
            <Link href={`/portfolio#${register.id}`} className="trace" style={{ color: "var(--fg-soft)" }}>
              {register.title}
            </Link>
          </nav>
        </Reveal>

        <div className="mt-8 grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,24rem)] lg:items-end">
          <Reveal>
            <h1 style={{ ...display, fontSize: "clamp(3rem, 9vw, 8rem)", lineHeight: 0.92 }}>{entry.name}</h1>
            <p className="prose mt-7" style={{ fontSize: "clamp(1.15rem, 2vw, 1.5rem)", color: "var(--fg)", maxWidth: "44ch", lineHeight: 1.55 }}>
              {entry.line}
            </p>
            {live ? (
              <div className="mt-9 flex flex-wrap gap-3">
                <Pill href={live.url} arrow filled external>
                  {t.caseStudy.visit(live.label)}
                </Pill>
              </div>
            ) : null}
          </Reveal>

          <Reveal delay={0.15}>
            <dl style={{ margin: 0 }}>
              {meta.map((m) => (
                <div key={m.term} className="flex items-baseline justify-between gap-6 py-3" style={{ borderTop: "1px solid var(--rule)" }}>
                  <dt className="sounding">{m.term}</dt>
                  <dd className="ui text-right text-[1rem]" style={{ margin: 0 }}>
                    {m.detail}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </header>

      {/* Cover */}
      <div className="shell mt-14">
        <Reveal y={40}>
          <div
            className="relative aspect-[16/10] overflow-hidden lg:aspect-[16/8]"
            style={{ background: "var(--fill)", border: "1px solid var(--rule)", borderRadius: 12 }}
          >
            {entry.image ? (
              <Image src={entry.image} alt={t.caseStudy.coverAlt(entry.name)} fill priority sizes="100vw" className="object-cover object-left-top" />
            ) : (
              <div className="absolute inset-0 flex flex-col items-start justify-end p-8 sm:p-14">
                <span className="sounding">{entry.status}</span>
                <span style={{ ...display, fontSize: "clamp(3rem, 10vw, 9rem)", lineHeight: 0.9, marginTop: "0.5rem" }}>
                  {entry.name}
                </span>
              </div>
            )}
          </div>
        </Reveal>
      </div>

      {/* Highlights */}
      {entry.highlights?.length ? (
        <section className="shell mt-16 sm:mt-20" aria-label={t.caseStudy.highlights}>
          <dl className="grid gap-px overflow-hidden sm:grid-cols-3" style={{ margin: 0, background: "var(--rule)", border: "1px solid var(--rule)", borderRadius: 10 }}>
            {entry.highlights.map((h, i) => (
              <Reveal key={h.label} delay={i * 0.1} className="flex flex-col-reverse bg-[var(--bg)] p-7 sm:p-9">
                <dt className="prose mt-3" style={{ fontSize: "1rem" }}>
                  {h.label}
                </dt>
                <dd style={{ ...display, margin: 0, fontSize: "clamp(2.6rem, 5vw, 4.2rem)", lineHeight: 1, color: "var(--accent-ink)" }}>
                  <CountUp value={h.value} />
                </dd>
              </Reveal>
            ))}
          </dl>
        </section>
      ) : null}

      {/* The case study */}
      <div className="shell mt-20 grid gap-x-16 gap-y-16 sm:mt-28 lg:grid-cols-[minmax(0,1fr)_minmax(0,20rem)]">
        <div>
          {(entry.sections?.length ? entry.sections : (entry.body ?? []).map((b, i) => ({ heading: i === 0 ? t.caseStudy.overview : "", body: b }))).map((s, i) => (
            <Reveal key={i} as="section" className="grid gap-4 pb-14 sm:grid-cols-[12rem_minmax(0,1fr)] sm:gap-10">
              <h2 className="sounding pt-1.5" style={{ color: "var(--accent-ink)", fontSize: "0.9rem" }}>
                {String(i + 1).padStart(2, "0")} · {s.heading}
              </h2>
              <p className="prose" style={{ fontSize: "clamp(1.08rem, 1.4vw, 1.25rem)", lineHeight: 1.75, color: "var(--fg)" }}>
                {s.body}
              </p>
            </Reveal>
          ))}
        </div>

        <aside className="self-start lg:sticky lg:top-28">
          {entry.services?.length ? (
            <Reveal>
              <h2 className="sounding mb-3">{t.caseStudy.whatWeDid}</h2>
              <ul className="flex flex-wrap gap-2" style={{ listStyle: "none", margin: 0, padding: 0 }}>
                {entry.services.map((s) => (
                  <li key={s} className="ui rounded-full px-3.5 py-1.5 text-[0.9rem]" style={{ background: "var(--fill)", border: "1px solid var(--rule)" }}>
                    {s}
                  </li>
                ))}
              </ul>
            </Reveal>
          ) : null}
          <Reveal delay={0.1}>
            <h2 className="sounding mt-9 mb-3">{t.caseStudy.builtWith}</h2>
            <ul className="flex flex-wrap gap-2" style={{ listStyle: "none", margin: 0, padding: 0 }}>
              {entry.stack.map((s) => (
                <li key={s} className="ui rounded-full px-3.5 py-1.5 text-[0.9rem]" style={{ border: "1px solid var(--rule)", color: "var(--fg-soft)" }}>
                  {s}
                </li>
              ))}
            </ul>
          </Reveal>
        </aside>
      </div>

      {/* Gallery */}
      {gallery.length ? (
        <section className="shell mt-8" aria-labelledby="screens-heading">
          <h2 id="screens-heading" className="sounding mb-6">
            {t.caseStudy.screens}
          </h2>
          <div className="grid gap-6 sm:grid-cols-2">
            {gallery.map((src, n) => (
              <Reveal key={src} delay={(n % 2) * 0.1}>
                <div className="relative aspect-[16/10] overflow-hidden" style={{ background: "var(--fill)", border: "1px solid var(--rule)", borderRadius: 10 }}>
                  <Image src={src} alt={t.caseStudy.screenAlt(entry.name, n + 1)} fill loading="lazy" sizes="(max-width: 640px) 100vw, 50vw" className="object-cover object-left-top" />
                </div>
              </Reveal>
            ))}
          </div>
        </section>
      ) : null}

      {/* Next */}
      <nav className="shell mt-24 sm:mt-32" aria-label={t.caseStudy.nextAria}>
        <DrawLine className="h-[2px] w-full" style={{ background: "var(--fg)" }} />
        <Link href={`/portfolio/${next.slug}`} className="group grid gap-6 pt-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
          <div>
            <span className="sounding">{t.caseStudy.next}</span>
            <h2
              className="mt-3 transition-colors duration-300 group-hover:text-[var(--accent-ink)]"
              style={{ ...display, fontSize: "clamp(2.4rem, 7vw, 6rem)", lineHeight: 0.95 }}
            >
              {next.name}
            </h2>
            <p className="prose mt-4" style={{ maxWidth: "52ch" }}>
              {next.line}
            </p>
          </div>
          <span
            aria-hidden
            className="flex h-20 w-20 items-center justify-center rounded-full transition-transform duration-500 group-hover:-rotate-45 group-hover:scale-110"
            style={{ background: "var(--fg)", color: "var(--bg)" }}
          >
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
              <path d="M5 12h13M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </Link>
      </nav>
    </article>
  );
}
