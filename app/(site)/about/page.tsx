import type { Metadata } from "next";
import Link from "next/link";
import SectionHead from "@/components/SectionHead";
import TeamGrid from "@/components/TeamGrid";
import Pill from "@/components/Pill";
import { Reveal } from "@/components/motion";
import { getCompanyRegisters } from "@/lib/queries";
import { TEAM } from "@/lib/team";
import { getT } from "@/lib/i18n";
import { lRegister } from "@/lib/localize";
import RailHint from "@/components/RailHint";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getT();
  return { title: t.nav.about, description: t.about.metaDescription, alternates: { canonical: "/about" } };
}

export default async function About() {
  const { lang, t } = await getT();
  const PRINCIPLES = t.about.principles;
  const registers = getCompanyRegisters().map((r) => lRegister(r, lang));
  const clients = registers.find((r) => r.id === "clients")?.entries ?? [];
  const products = registers.find((r) => r.id === "products")?.entries ?? [];

  const facts = [
    { term: t.about.based, detail: t.common.basedIn },
    { term: t.about.clientProjects, detail: String(clients.length) },
    { term: t.about.ownProducts, detail: products.map((p) => p.name).join(", ") },
    { term: t.about.team, detail: t.about.people(TEAM.length) },
  ];

  return (
    <div className="shell pt-10 sm:pt-16">
      <SectionHead as="h1" eyebrow={t.about.eyebrow} title={t.about.title} />

      <div className="grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)]">
        <Reveal>
          <p className="prose" style={{ fontSize: "clamp(1.3rem, 2.4vw, 1.9rem)", lineHeight: 1.5, color: "var(--fg)", maxWidth: "32ch" }}>
            {t.about.lead}
          </p>
          <div className="prose mt-8" style={{ maxWidth: "60ch" }}>
            <p>
              {t.about.clientsBefore}
              {clients.map((c, i) => (
                <span key={c.slug}>
                  <Link href={`/portfolio/${c.slug}`} className="trace" style={{ color: "var(--fg)" }}>
                    {c.name}
                  </Link>
                  {i < clients.length - 2 ? ", " : i === clients.length - 2 ? t.about.and : ""}
                </span>
              ))}
              {t.about.clientsAfter}
            </p>
            <p>
              {t.about.running}
            </p>
          </div>
          <div className="mt-9 flex flex-wrap gap-4">
            <Pill href="/contact" arrow filled>
              {t.common.startProject}
            </Pill>
            <Pill href="/portfolio">{t.common.seeWork}</Pill>
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <dl style={{ margin: 0 }}>
            {facts.map((f) => (
              <div key={f.term} className="flex items-baseline justify-between gap-5 py-3" style={{ borderTop: "1px solid var(--rule)" }}>
                <dt className="sounding shrink-0">{f.term}</dt>
                <dd className="ui text-right text-[1rem]" style={{ margin: 0 }}>
                  {f.detail}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>

      <section className="mt-24 sm:mt-32" aria-labelledby="principles-heading">
        <SectionHead id="principles-heading" eyebrow={t.about.principlesEyebrow} title={t.about.principlesTitle} />
        <div className="rail grid gap-6 md:grid-cols-2">
          {PRINCIPLES.map((p, i) => (
            <Reveal key={p.title} delay={(i % 2) * 0.1}>
              <div className="lift h-full p-8 sm:p-10" style={{ background: "var(--fill)", borderRadius: 10 }}>
                <span className="sounding" style={{ color: "var(--accent-ink)" }}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="ui mt-3 text-[1.45rem] font-semibold">{p.title}</h3>
                <p className="prose mt-3" style={{ fontSize: "1.02rem" }}>
                  {p.detail}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
        <RailHint />
      </section>

      <section className="mt-24 sm:mt-32" aria-labelledby="team-heading">
        <SectionHead id="team-heading" eyebrow={t.about.teamEyebrow} title={t.about.teamTitle} action={{ href: "/team", label: t.about.allProfiles }} />
        <TeamGrid />
      </section>
    </div>
  );
}
