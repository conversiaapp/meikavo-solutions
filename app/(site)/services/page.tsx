import type { Metadata } from "next";
import Link from "next/link";
import SectionHead from "@/components/SectionHead";
import ServiceList from "@/components/ServiceList";
import ProcessSteps from "@/components/ProcessSteps";
import Pill from "@/components/Pill";
import { Reveal } from "@/components/motion";
import { getCompanyRegisters, getSkills, getTech } from "@/lib/queries";
import { entryHref } from "@/lib/registers";
import { getT } from "@/lib/i18n";
import { lArea, lRegister, lSkill } from "@/lib/localize";
import RailHint from "@/components/RailHint";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getT();
  return { title: t.nav.services, description: t.services.metaDescription, alternates: { canonical: "/services" } };
}

/** Which projects prove which service. Slugs from the company registers. */
const PROOF: Record<string, string[]> = {
  "Custom software and platforms": ["luxquant", "conversia-map"],
  "AI integration": ["conversia"],
  "ERP, POS and business systems": ["bantoo", "bantoo-hub"],
  "Company websites": ["sasco-group", "selera-tata-sentosa", "eden-clinic", "nuattime"],
};

export default async function ServicesPage() {
  const { lang, t } = await getT();
  const services = getSkills().map((s) => lSkill(s, lang));
  const stack = getTech();
  const MODELS = t.services.models;
  const entries = getCompanyRegisters().map((r) => lRegister(r, lang)).flatMap((r) => r.entries.map((e) => ({ ...e, register: r.id })));
  const bySlug = Object.fromEntries(entries.map((e) => [e.slug, e]));

  return (
    <div className="shell pt-10 sm:pt-16">
      <SectionHead
        as="h1"
        eyebrow={t.services.eyebrow}
        title={t.services.title}
        blurb={t.services.blurb}
      />

      <ServiceList services={services} />

      {/* Proof, per service */}
      <section className="mt-24 sm:mt-32" aria-labelledby="proof-heading">
        <SectionHead
          id="proof-heading"
          eyebrow={t.services.proofEyebrow}
          title={t.services.proofTitle}
          blurb={t.services.proofBlurb}
        />
        <div className="rail grid gap-6 md:grid-cols-2">
          {Object.entries(PROOF).map(([service, slugs], i) => (
            <Reveal key={service} delay={(i % 2) * 0.1}>
              <div className="h-full p-7 sm:p-9" style={{ border: "1px solid var(--rule)", borderRadius: 8 }}>
                <h3 className="ui text-[1.3rem] font-semibold">{lArea(service, lang)}</h3>
                <ul className="mt-5" style={{ listStyle: "none", margin: "1.25rem 0 0", padding: 0 }}>
                  {slugs
                    .map((s) => bySlug[s])
                    .filter(Boolean)
                    .map((e) => (
                      <li key={e.slug}>
                        <Link
                          href={entryHref(e.register, e.slug)}
                          className="group flex items-baseline justify-between gap-5 py-3"
                          style={{ borderTop: "1px solid var(--rule)" }}
                        >
                          <span className="ui text-[1.05rem] font-medium transition-colors duration-300 group-hover:text-[var(--accent-ink)]">
                            {e.name}
                          </span>
                          <span className="sounding text-right">{e.sector}</span>
                        </Link>
                      </li>
                    ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
        <RailHint />
      </section>

      {/* Process */}
      <section id="process" className="mt-24 scroll-mt-28 sm:mt-32" aria-labelledby="process-heading">
        <SectionHead
          id="process-heading"
          eyebrow={t.services.processEyebrow}
          title={t.services.processTitle}
          blurb={t.services.processBlurb}
        />
        <ProcessSteps />
      </section>

      {/* Engagement models */}
      <section className="mt-24 sm:mt-32" aria-labelledby="models-heading">
        <SectionHead
          id="models-heading"
          eyebrow={t.services.modelsEyebrow}
          title={t.services.modelsTitle}
        />
        <div className="rail grid gap-6 lg:grid-cols-3">
          {MODELS.map((m, i) => (
            <Reveal key={m.name} delay={i * 0.1}>
              <div
                className="lift flex h-full flex-col p-8 sm:p-10"
                style={{ background: i === 1 ? "var(--fg)" : "var(--fill)", color: i === 1 ? "var(--bg)" : "var(--fg)", borderRadius: 10 }}
              >
                <span className="sounding" style={{ color: i === 1 ? "var(--accent)" : "var(--accent-ink)" }}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="ui mt-4 text-[1.6rem] font-semibold">{m.name}</h3>
                <p className="mt-4 flex-1" style={{ lineHeight: 1.7, opacity: 0.8 }}>
                  {m.detail}
                </p>
                <p className="sounding mt-8" style={{ color: "inherit", opacity: 0.7 }}>
                  {t.services.goodFor} {m.fit}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
        <RailHint />
      </section>

      {/* Stack */}
      <section className="mt-24 sm:mt-32" aria-labelledby="stack-heading">
        <SectionHead id="stack-heading" eyebrow={t.services.stackEyebrow} title={t.services.stackTitle} />
        <Reveal>
          <ul className="flex flex-wrap gap-2.5" style={{ listStyle: "none", margin: 0, padding: 0 }}>
            {stack.map((tech) => (
              <li
                key={tech}
                className="ui rounded-full text-[0.95rem] transition-colors duration-300 hover:border-[var(--accent-ink)] hover:text-[var(--fg)]"
                style={{ border: "1px solid var(--rule)", color: "var(--fg-soft)", padding: "0.5rem 1.1rem" }}
              >
                {tech}
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      <Reveal className="mt-24 flex flex-col items-start gap-6 pt-10 sm:mt-32 sm:flex-row sm:items-center sm:justify-between" >
        <p
          style={{
            fontFamily: "var(--font-logo), var(--font-display)",
            fontWeight: 600,
            fontSize: "clamp(1.8rem, 3.6vw, 3rem)",
            letterSpacing: "-0.04em",
            lineHeight: 1.05,
            maxWidth: "20ch",
          }}
        >
          {t.services.closing}
        </p>
        <Pill href="/contact" arrow filled>
          {t.common.startProject}
        </Pill>
      </Reveal>
    </div>
  );
}
