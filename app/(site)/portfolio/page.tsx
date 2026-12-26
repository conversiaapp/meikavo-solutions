import type { Metadata } from "next";
import SectionHead from "@/components/SectionHead";
import ProjectCard from "@/components/ProjectCard";
import Pill from "@/components/Pill";
import { Reveal } from "@/components/motion";
import { getCompanyRegisters } from "@/lib/queries";
import { entryHref } from "@/lib/registers";
import { getT } from "@/lib/i18n";
import { lRegister } from "@/lib/localize";
import RailHint from "@/components/RailHint";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getT();
  return { title: t.nav.portfolio, description: t.portfolio.metaDescription, alternates: { canonical: "/portfolio" } };
}

export default async function PortfolioPage() {
  const { lang, t } = await getT();
  const registers = getCompanyRegisters().map((r) => lRegister(r, lang));
  const total = registers.reduce((n, r) => n + r.entries.length, 0);

  return (
    <div className="shell pt-10 sm:pt-16">
      <SectionHead
        as="h1"
        eyebrow={t.portfolio.eyebrow(total)}
        title={t.portfolio.title}
        blurb={t.portfolio.blurb}
      />

      {/* Jump links */}
      <Reveal className="-mt-4 mb-16 flex flex-wrap gap-3">
        {registers.map((r) => (
          <a
            key={r.id}
            href={`#${r.id}`}
            className="ui rounded-full px-5 py-2.5 text-[0.95rem] font-medium transition-colors duration-300 hover:bg-[var(--accent)]"
            style={{ border: "1px solid var(--fg)" }}
          >
            {r.title} <span className="sounding ml-1">{r.entries.length}</span>
          </a>
        ))}
      </Reveal>

      {registers.map((r) => (
        <section key={r.id} id={r.id} className="scroll-mt-28 pb-24 sm:pb-32" aria-labelledby={`${r.id}-heading`}>
          <Reveal className="mb-12 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <h2
              id={`${r.id}-heading`}
              style={{
                fontFamily: "var(--font-logo), var(--font-display)",
                fontWeight: 600,
                fontSize: "clamp(1.9rem, 3.6vw, 3rem)",
                letterSpacing: "-0.045em",
              }}
            >
              {r.title}
            </h2>
            <p className="prose" style={{ maxWidth: "52ch" }}>
              {r.blurb}
            </p>
          </Reveal>
          <div className="rail grid gap-x-8 gap-y-16 lg:grid-cols-2 lg:gap-y-20">
            {r.entries.map((e, i) => (
              <ProjectCard key={e.slug} entry={e} href={entryHref(r.id, e.slug)} delay={(i % 2) * 0.1} priority={i < 2} />
            ))}
          </div>
          {r.entries.length > 1 ? <RailHint /> : null}
        </section>
      ))}

      <Reveal className="flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
        <p
          style={{
            fontFamily: "var(--font-logo), var(--font-display)",
            fontWeight: 600,
            fontSize: "clamp(1.8rem, 3.6vw, 3rem)",
            letterSpacing: "-0.04em",
            lineHeight: 1.05,
            maxWidth: "18ch",
          }}
        >
          {t.portfolio.closing}
        </p>
        <Pill href="/contact" arrow filled>
          {t.common.startProject}
        </Pill>
      </Reveal>
    </div>
  );
}
