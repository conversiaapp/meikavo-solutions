import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Pill from "@/components/Pill";
import SectionHead from "@/components/SectionHead";
import VentureList from "@/components/VentureList";
import ClientGrid from "@/components/ClientGrid";
import ModelRegister from "@/components/ModelRegister";
import SystemList from "@/components/SystemList";
import PrototypeList from "@/components/PrototypeList";
import ProjectCard from "@/components/ProjectCard";
import { Reveal } from "@/components/motion";
import { TEAM, memberBySlug, initials, type Experience, type Member } from "@/lib/team";
import { getCareer, getMemberRegisters, getModels, getRecognition } from "@/lib/queries";
import type { Entry, Model, Register } from "@/lib/content";
import { getT, type Dict } from "@/lib/i18n";
import { lCareer, lMember, lModel, lRecognition, lRegister } from "@/lib/localize";
import RailHint from "@/components/RailHint";

export function generateStaticParams() {
  return TEAM.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const { lang, t } = await getT();
  const base = memberBySlug(slug);
  if (!base) return {};
  const m = lMember(base, lang);
  return {
    title: m.name,
    alternates: { canonical: `/team/${m.slug}` },
    description: m.pending ? t.member.metaPending(m.name) : t.member.metaDescription(m.name, m.role, m.line),
  };
}

const display = {
  fontFamily: "var(--font-logo), var(--font-display)",
  fontWeight: 600,
  letterSpacing: "-0.05em",
} as const;

function Portrait({ member, t }: { member: Member; t: Dict }) {
  return (
    <div
      className="relative aspect-square w-full max-w-[17rem] overflow-hidden sm:max-w-[20rem] lg:aspect-[4/5] lg:max-w-none"
      style={{ background: member.portrait ? "var(--disc)" : "var(--fill)", border: "1px solid var(--rule)", borderRadius: 12 }}
    >
      {member.portrait ? (
        <Image src={member.portrait} alt={t.team.portraitAlt(member.name)} fill priority sizes="24rem" className={member.portrait.endsWith(".svg") ? "object-contain object-bottom" : "object-cover object-top"} />
      ) : (
        <span aria-hidden className="absolute inset-0 flex items-center justify-center" style={{ ...display, fontSize: "7rem", color: "var(--fg-faint)" }}>
          {initials(member.name)}
        </span>
      )}
    </div>
  );
}

function RegisterHeading({ register, count }: { register: Register; count: string }) {
  return (
    <Reveal className="mb-8 grid gap-3 pt-5 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-baseline sm:gap-10">
      <div style={{ borderTop: "2px solid var(--fg)", paddingTop: "1.25rem" }}>
        <h3 style={{ ...display, fontSize: "clamp(1.7rem, 3.2vw, 2.5rem)" }}>{register.title}</h3>
        <p className="prose mt-3" style={{ maxWidth: "56ch", fontSize: "1rem" }}>
          {register.blurb}
        </p>
      </div>
      <div className="sounding">{count}</div>
    </Reveal>
  );
}

/** A register written in lib/team.ts: screenshot cards, each opening a detail page. */
function StaticRegister({ register, base, t }: { register: Register; base: string; t: Dict }) {
  const e = register.entries;
  const research = register.id.endsWith("research");
  return (
    <div className="pt-16 first:pt-0 sm:pt-20">
      <RegisterHeading register={register} count={t.member.count(e.length, research ? "paper" : "project")} />
      <div className={`grid gap-x-8 gap-y-14 ${e.length > 1 ? "rail md:grid-cols-2" : ""}`}>
        {e.map((entry, i) => (
          <ProjectCard
            key={entry.slug}
            entry={entry}
            href={`${base}/${entry.slug}`}
            delay={(i % 2) * 0.08}
            badge={research ? t.card.paper : t.card.personal}
            cta={research ? t.card.readStudy : t.card.viewProject}
          />
        ))}
      </div>
      {e.length > 1 ? <RailHint /> : null}
    </div>
  );
}

function ExperienceList({ items }: { items: Experience[] }) {
  return (
    <ol style={{ listStyle: "none", margin: 0, padding: 0 }}>
      {items.map((job, i) => (
        <Reveal as="li" key={job.role + job.org} delay={i * 0.05} className="grid gap-x-12 gap-y-2 border-t border-[var(--rule)] py-6 sm:gap-y-3 sm:py-8 lg:grid-cols-[8rem_minmax(0,22rem)_minmax(0,1fr)]">
          <div className="sounding lg:pt-1.5" style={{ fontSize: "0.9rem", color: "var(--fg)" }}>
            {job.year}
          </div>
          <div>
            <h3 className="ui text-[1.2rem] font-semibold">{job.role}</h3>
            <div className="sounding mt-1">{job.org}</div>
          </div>
          <p className="prose" style={{ maxWidth: "62ch", fontSize: "1rem" }}>
            {job.detail}
          </p>
        </Reveal>
      ))}
    </ol>
  );
}

/** Marco's database registers, each in the layout that suits it. */
function PersonalRegister({ register, base, models, t }: { register: Register; base: string; models: Model[]; t: Dict }) {
  const e: Entry[] = register.entries;
  const body: Record<string, React.ReactNode> = {
    "marco-platforms": <VentureList entries={e} base={base} />,
    "marco-websites": <ClientGrid entries={e} base={base} />,
    "marco-ai": e[0] ? <ModelRegister entry={e[0]} models={models} base={base} /> : null,
    "marco-systems": <SystemList entries={e} base={base} />,
    "marco-prototypes": <PrototypeList entries={e} base={base} />,
  };
  return (
    <div className="pt-16 first:pt-0 sm:pt-20">
      <RegisterHeading
        register={register}
        count={register.id === "marco-ai" ? t.member.count(models.length, "model") : t.member.count(e.length, "project")}
      />
      {body[register.id] ?? <SystemList entries={e} base={base} />}
    </div>
  );
}

function TeamNav({ current, t, team }: { current: string; t: Dict; team: Member[] }) {
  const others = team.filter((m) => m.slug !== current);
  return (
    <nav className="shell mt-24 sm:mt-32" aria-label={t.member.teamAria}>
      <div className="pt-8" style={{ borderTop: "2px solid var(--fg)" }}>
        <span className="sounding">{t.member.alsoAt}</span>
        <ul className="mt-4 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-4" style={{ listStyle: "none", margin: 0, padding: 0 }}>
          {others.map((m) => (
            <li key={m.slug}>
              <Link href={`/team/${m.slug}`} className="group flex items-baseline justify-between gap-4 py-4" style={{ borderBottom: "1px solid var(--rule)" }}>
                <span className="ui text-[1.2rem] font-semibold transition-colors duration-300 group-hover:text-[var(--accent-ink)]">{m.name}</span>
                <span className="sounding shrink-0">{m.pending ? t.member.soon : m.role.split("·")[0]}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}

export default async function MemberPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const { lang, t } = await getT();
  const found = memberBySlug(slug);
  if (!found) notFound();
  const member = lMember(found, lang);
  const team = TEAM.map((m) => lMember(m, lang));

  const registers = member.personalPortfolio ? getMemberRegisters(member.slug).filter((r) => r.entries.length).map((r) => lRegister(r, lang)) : [];
  const career: Experience[] = member.personalPortfolio ? getCareer().map((c) => lCareer(c, lang)) : member.experience;
  const recognition = member.personalPortfolio ? getRecognition().map((r) => lRecognition(r, lang)) : [];
  const models = member.personalPortfolio ? getModels().map((m) => lModel(m, lang)) : [];
  const personalCount = registers.reduce((n, r) => n + r.entries.length, 0) + member.portfolio.reduce((n, r) => n + r.entries.length, 0);

  const facts = [
    ...(member.role ? [{ term: t.member.role, detail: member.role }] : []),
    ...(member.education ? [{ term: t.member.education, detail: member.education }] : []),
    { term: t.member.based, detail: t.member.basedValue },
    ...(personalCount ? [{ term: t.member.projects, detail: String(personalCount) }] : []),
    ...(member.publications.length ? [{ term: t.member.publications, detail: String(member.publications.length) }] : []),
    ...(recognition.length ? [{ term: t.member.placings, detail: String(recognition.length) }] : []),
  ];

  return (
    <div>
      <header className="shell pt-8 sm:pt-12">
        <Reveal y={12}>
          <Link href="/team" className="sounding trace inline-block" style={{ color: "var(--fg-soft)", fontSize: "0.85rem" }}>
            {t.member.back}
          </Link>
        </Reveal>

        <div className="mt-8 grid gap-x-16 gap-y-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,24rem)]">
          <Reveal>
            <h1 style={{ ...display, fontSize: "clamp(2.8rem, 8vw, 7rem)", lineHeight: 0.94 }}>{member.name}</h1>
            {member.role ? (
              <p className="ui mt-5 text-[1.15rem] font-medium" style={{ color: "var(--accent-ink)" }}>
                {member.role}
              </p>
            ) : null}
            <p className="prose mt-7" style={{ fontSize: "clamp(1.2rem, 2.1vw, 1.55rem)", lineHeight: 1.55, color: "var(--fg)", maxWidth: "36ch" }}>
              {member.pending ? t.member.pending(member.short) : member.line}
            </p>
            {member.bio.length ? (
              <div className="prose mt-7" style={{ maxWidth: "60ch" }}>
                {member.bio.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            ) : null}
            {member.links.length ? (
              <div className="mt-9 flex flex-wrap items-center gap-3">
                {member.links.map((l, i) => (
                  <Pill key={l.url} href={l.url} size={i === 0 ? "md" : "sm"} arrow={i === 0} filled={i === 0} download={l.download} external>
                    {l.label}
                  </Pill>
                ))}
              </div>
            ) : null}
          </Reveal>

          <Reveal delay={0.15} className="self-start">
            <Portrait member={member} t={t} />
            <dl style={{ margin: "1.5rem 0 0" }}>
              {facts.map((f) => (
                <div key={f.term} className="flex items-baseline justify-between gap-5 py-2.5" style={{ borderTop: "1px solid var(--rule)" }}>
                  <dt className="sounding shrink-0">{f.term}</dt>
                  <dd className="ui text-right text-[0.95rem]" style={{ margin: 0 }}>
                    {f.detail}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </header>

      {member.focus.length ? (
        <section className="shell mt-24 sm:mt-32" aria-labelledby="focus-heading">
          <SectionHead id="focus-heading" eyebrow={t.member.focusEyebrow} title={t.member.focusTitle(member.short)} />
          <div className="rail rail-cards grid gap-x-16 md:grid-cols-2">
            {member.focus.map((s, i) => (
              <Reveal key={s.area} delay={(i % 2) * 0.1} className="md:py-7" >
                <div style={{ borderTop: "1px solid var(--rule)", paddingTop: "1.75rem" }}>
                  <h3 className="ui text-[1.4rem] font-semibold">{s.area}</h3>
                  <p className="prose mt-3" style={{ maxWidth: "50ch", fontSize: "1.02rem" }}>
                    {s.detail}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
          <RailHint />
          {member.skills.length ? (
            <Reveal className="mt-10">
              <ul className="flex flex-wrap gap-2.5" style={{ listStyle: "none", margin: 0, padding: 0 }}>
                {member.skills.map((t) => (
                  <li key={t} className="ui rounded-full text-[0.9rem]" style={{ border: "1px solid var(--rule)", color: "var(--fg-soft)", padding: "0.45rem 1rem" }}>
                    {t}
                  </li>
                ))}
              </ul>
            </Reveal>
          ) : null}
        </section>
      ) : null}

      {member.publications.length ? (
        <section className="shell mt-24 sm:mt-32" aria-labelledby="pub-heading">
          <SectionHead id="pub-heading" eyebrow={t.member.researchEyebrow} title={t.member.publications} />
          {member.publications.map((p) => (
            <Reveal key={p.title}>
              <article className="p-8 sm:p-10" style={{ background: "var(--fill)", border: "1px solid var(--rule)", borderRadius: 10 }}>
                <p className="sounding">
                  {p.venue} · {p.year}
                  {p.doi ? ` · DOI ${p.doi}` : ""}
                </p>
                <h3 className="mt-4" style={{ ...display, fontSize: "clamp(1.6rem, 3vw, 2.4rem)", lineHeight: 1.1, maxWidth: "30ch" }}>
                  {p.title}
                </h3>
                <p className="prose mt-4">{p.authors.join(", ")}</p>
                <div className="mt-7 flex flex-wrap gap-3">
                  {p.links.map((l, i) => (
                    <Pill key={l.url} href={l.url} size="sm" arrow={i === 0} external>
                      {l.label}
                    </Pill>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </section>
      ) : null}

      {member.portfolio.length || registers.length ? (
        <section id="portfolio" className="shell mt-24 scroll-mt-28 sm:mt-32" aria-labelledby="portfolio-heading">
          <SectionHead
            id="portfolio-heading"
            eyebrow={t.member.portfolioEyebrow}
            title={t.member.portfolioTitle(member.short)}
            blurb={t.member.portfolioBlurb(member.short)}
          />

          {member.portfolio.map((r) => (
            <StaticRegister key={r.id} register={r} base={`/team/${member.slug}`} t={t} />
          ))}

          {registers.map((r) => (
            <PersonalRegister key={r.id} register={r} base={`/team/${member.slug}`} models={models} t={t} />
          ))}
        </section>
      ) : null}

      {career.length ? (
        <section className="shell mt-24 sm:mt-32" aria-labelledby="career-heading">
          <SectionHead id="career-heading" eyebrow={t.member.careerEyebrow} title={t.member.careerTitle} />
          <ExperienceList items={career} />
        </section>
      ) : null}

      {member.organisations.length ? (
        <section className="shell mt-24 sm:mt-32" aria-labelledby="org-heading">
          <SectionHead id="org-heading" eyebrow={t.member.orgEyebrow} title={t.member.orgTitle} />
          <ExperienceList items={member.organisations} />
        </section>
      ) : null}

      {member.schooling.length ? (
        <section className="shell mt-24 sm:mt-32" aria-labelledby="edu-heading">
          <SectionHead id="edu-heading" eyebrow={t.member.eduEyebrow} title={t.member.eduTitle(member.short)} />
          <ul className="grid gap-x-14 md:grid-cols-2" style={{ listStyle: "none", margin: 0, padding: 0 }}>
            {member.schooling.map((ed, i) => (
              <Reveal as="li" key={ed.school} delay={i * 0.08} className="py-7" >
                <div style={{ borderTop: "1px solid var(--rule)", paddingTop: "1.5rem" }}>
                  <div className="flex items-baseline justify-between gap-5">
                    <h3 className="ui text-[1.3rem] font-semibold">{ed.school}</h3>
                    {ed.year ? <span className="sounding shrink-0">{ed.year}</span> : null}
                  </div>
                  {ed.degree ? <p className="prose mt-2" style={{ fontSize: "1rem" }}>{ed.degree}</p> : null}
                  {ed.note ? (
                    <p className="prose mt-2" style={{ fontSize: "0.92rem", color: "var(--fg-soft)" }}>
                      {ed.note}
                    </p>
                  ) : null}
                </div>
              </Reveal>
            ))}
          </ul>
        </section>
      ) : null}

      {recognition.length ? (
        <section className="shell mt-24 sm:mt-32" aria-labelledby="recognition-heading">
          <SectionHead id="recognition-heading" eyebrow={t.member.recognitionEyebrow} title={t.member.recognitionTitle} />
          <ul className="grid gap-x-14 md:grid-cols-2" style={{ listStyle: "none", margin: 0, padding: 0 }}>
            {recognition.map((r) => (
              <li key={r.id} className="flex items-baseline gap-5 py-3.5" style={{ borderBottom: "1px solid var(--rule)" }}>
                <span className="sounding shrink-0" style={{ minWidth: "2.6rem" }}>
                  {r.year}
                </span>
                <span className="ui flex-1 text-[0.975rem]">
                  {r.url ? (
                    <a href={r.url} target="_blank" rel="noopener noreferrer" className="trace">
                      {r.title}
                    </a>
                  ) : (
                    r.title
                  )}
                </span>
                {r.note ? <span className="sounding hidden shrink-0 text-right sm:block">{r.note}</span> : null}
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <TeamNav current={member.slug} t={t} team={team} />
    </div>
  );
}
