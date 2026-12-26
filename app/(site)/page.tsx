import type { Metadata } from "next";
import Link from "next/link";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import SectionHead from "@/components/SectionHead";
import ProjectCard from "@/components/ProjectCard";
import ProcessSteps from "@/components/ProcessSteps";
import Pill from "@/components/Pill";
import { Reveal } from "@/components/motion";
import { getCompanyRegisters, getSkills } from "@/lib/queries";
import { entryHref } from "@/lib/registers";
import { getT } from "@/lib/i18n";
import { lRegister, lSkill } from "@/lib/localize";
import RailHint from "@/components/RailHint";

export const metadata: Metadata = { alternates: { canonical: "/" } };

/** The three floating screenshots in the hero, in order. */
const HERO = ["conversia", "luxquant", "bantoo"];
/** The order work appears in on the home page — strongest first. */
const SHOWCASE = ["conversia", "sasco-group", "bantoo", "eden-clinic", "selera-tata-sentosa", "luxquant"];

/** A short line per service for the home page; the full text is on /services. */
const SERVICE_ICONS = ["◆", "◎", "▦", "◰", "◇", "↻"];

export default async function Home() {
  const { lang, t } = await getT();
  const registers = getCompanyRegisters().map((r) => lRegister(r, lang));
  const services = getSkills().map((s) => lSkill(s, lang));
  const all = registers.flatMap((r) => r.entries.map((e) => ({ entry: e, register: r.id })));
  const clients = registers.find((r) => r.id === "clients")?.entries ?? [];
  const products = registers.find((r) => r.id === "products")?.entries ?? [];

  const showcase = SHOWCASE.map((slug) => all.find((x) => x.entry.slug === slug)).filter(
    (x): x is (typeof all)[number] => Boolean(x)
  );
  const shots = HERO.map((slug) => all.find((x) => x.entry.slug === slug))
    .filter((x): x is (typeof all)[number] => Boolean(x?.entry.image))
    .map((x) => ({ src: x.entry.image!, name: x.entry.name }));

  return (
    <>
      <Hero
        shots={shots}
        stats={[
          { value: String(clients.length), label: t.hero.statClients },
          { value: String(products.length), label: t.hero.statProducts },
          { value: String(services.length), label: t.hero.statServices },
        ]}
      />

      {/* Who we have built for */}
      <section aria-label={t.home.clientsAria}>
        <p className="shell sounding mb-5" style={{ fontSize: "0.82rem" }}>
          {t.home.builtFor}
        </p>
        <Marquee items={all.map((x) => x.entry.name)} />
      </section>

      {/* What we do */}
      <section className="shell pt-24 sm:pt-32" aria-labelledby="what-heading">
        <SectionHead
          id="what-heading"
          eyebrow={t.home.whatEyebrow}
          title={t.home.whatTitle}
          blurb={t.home.whatBlurb}
          action={{ href: "/services", label: t.home.whatAction }}
        />
        <ul
          className="grid gap-px overflow-hidden sm:grid-cols-2 lg:grid-cols-3"
          style={{ listStyle: "none", margin: 0, padding: 0, background: "var(--rule)", border: "1px solid var(--rule)", borderRadius: 8 }}
        >
          {services.map((s, i) => (
            <Reveal as="li" key={s.id} delay={(i % 3) * 0.08} className="group relative flex items-center gap-4 bg-[var(--bg)] px-5 py-4 transition-colors duration-300 hover:bg-[var(--fill)] sm:block sm:p-9">
              <Link href="/services" className="absolute inset-0" aria-label={s.area} />
              <span
                aria-hidden
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[1rem] transition-colors duration-300 group-hover:bg-[var(--accent)] sm:h-11 sm:w-11 sm:text-[1.1rem]"
                style={{ border: "1px solid var(--rule)", color: "var(--accent-ink)" }}
              >
                {SERVICE_ICONS[i % SERVICE_ICONS.length]}
              </span>
              <h3 className="ui flex-1 text-[1.1rem] font-semibold transition-colors duration-300 group-hover:text-[var(--accent-ink)] sm:mt-6 sm:text-[1.35rem]">
                {s.area}
              </h3>
              <span aria-hidden className="sm:hidden" style={{ color: "var(--fg-soft)" }}>→</span>
              <p className="prose mt-3 hidden sm:block" style={{ fontSize: "1rem" }}>
                {s.detail.split(". ")[0].replace(/\.$/, "")}.
              </p>
            </Reveal>
          ))}
        </ul>
      </section>

      {/* Selected work */}
      <section className="shell pt-24 sm:pt-32" aria-labelledby="work-heading">
        <SectionHead
          id="work-heading"
          eyebrow={t.home.workEyebrow}
          title={t.home.workTitle}
          blurb={t.home.workBlurb}
          action={{ href: "/portfolio", label: t.home.seeAll(all.length) }}
        />
        <div className="rail grid gap-x-8 gap-y-16 lg:grid-cols-12 lg:gap-y-24">
          {showcase.map((x, i) => {
            const wide = i % 4 === 0 || i % 4 === 3;
            return (
              <div key={x.entry.slug} className={wide ? "lg:col-span-7" : "lg:col-span-5"}>
                <ProjectCard
                  entry={x.entry}
                  href={entryHref(x.register, x.entry.slug)}
                  tall={wide}
                  delay={(i % 2) * 0.1}
                />
              </div>
            );
          })}
        </div>
        <RailHint />
        <Reveal className="mt-10 flex justify-center sm:mt-16">
          <Pill href="/portfolio" arrow>
            {t.home.viewPortfolio}
          </Pill>
        </Reveal>
      </section>

      {/* How we work */}
      <section className="shell pt-24 sm:pt-32" aria-labelledby="process-heading">
        <SectionHead
          id="process-heading"
          eyebrow={t.home.processEyebrow}
          title={t.home.processTitle}
          blurb={t.home.processBlurb}
          action={{ href: "/services#process", label: t.home.processAction }}
        />
        <ProcessSteps />
      </section>

      {/* Closing call */}
      <section className="shell pt-24 sm:pt-32">
        <Reveal>
          <div
            className="relative grid gap-10 overflow-hidden p-8 sm:p-12 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:p-20"
            style={{ background: "var(--fg)", color: "var(--bg)", borderRadius: 12 }}
          >
            <span aria-hidden className="glow" style={{ width: 420, height: 420, right: "-8%", top: "-40%", background: "var(--accent)", opacity: 0.35 }} />
            <div className="relative">
              <p className="sounding" style={{ color: "color-mix(in srgb, var(--bg) 65%, transparent)" }}>
                {t.home.ctaEyebrow}
              </p>
              <h2
                className="mt-4"
                style={{
                  fontFamily: "var(--font-logo), var(--font-display)",
                  fontWeight: 600,
                  fontSize: "clamp(2.3rem, 5.5vw, 4.75rem)",
                  letterSpacing: "-0.05em",
                  lineHeight: 1,
                  maxWidth: "16ch",
                }}
              >
                {t.home.ctaTitle}
              </h2>
              <p className="mt-6" style={{ maxWidth: "50ch", fontSize: "1.1rem", lineHeight: 1.7, color: "color-mix(in srgb, var(--bg) 75%, transparent)" }}>
                {t.home.ctaBody}
              </p>
            </div>
            <div className="relative">
              <Link
                href="/contact"
                className="ui inline-flex items-center gap-3 rounded-full px-8 py-4 text-[1.1rem] font-medium transition-transform duration-300 hover:scale-[1.04]"
                style={{ background: "var(--accent)", color: "var(--on-accent)" }}
              >
                {t.common.startProject} <span aria-hidden>→</span>
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
