import type { Metadata } from "next";
import { getProfile } from "@/lib/queries";
import Pill from "@/components/Pill";
import { getT, type Dict } from "@/lib/i18n";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getT();
  return { title: t.nav.contact, description: t.contact.metaDescription, alternates: { canonical: "/contact" } };
}

function routesFor(profile: { email: string }, t: Dict) {
  return [
    {
      label: "Email",
      detail: profile.email,
      href: `mailto:${profile.email}`,
      note: t.contact.emailNote,
    },
    {
      label: "Conversia",
      detail: "conversia.digital",
      href: "https://conversia.digital/",
      note: t.contact.conversiaNote,
    },
    {
      label: "Bantoo",
      detail: "bantoo.digital",
      href: "https://www.bantoo.digital/",
      note: t.contact.bantooNote,
    },
  ];
}

export default async function Contact() {
  const { t } = await getT();
  const BRIEF = t.contact.brief;
  const profile = getProfile();
  const routes = routesFor(profile, t);
  return (
    <div className="shell pt-10 sm:pt-16">
      <h1 style={{ fontFamily: "var(--font-logo), var(--font-display)", fontWeight: 600, letterSpacing: "-0.05em", lineHeight: 0.95, fontSize: "clamp(3rem, 8vw, 7rem)", maxWidth: "11ch" }}>
        {t.contact.title}
      </h1>

      <div className="mt-10 grid gap-14 lg:mt-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,30rem)] lg:gap-24">
        <div>
          <p
            className="prose"
            style={{ fontSize: "clamp(1.15rem, 2.1vw, 1.45rem)", color: "var(--fg)", maxWidth: "36ch" }}
          >
            {t.contact.lead}
          </p>
          <div className="mt-8 mb-12">
            <Pill href={`mailto:${profile.email}?subject=${encodeURIComponent(t.contact.subject)}`} arrow>
              {t.contact.emailUs}
            </Pill>
          </div>

          <h2 className="ui mb-2 pb-3 text-[1.1rem] font-semibold" style={{ borderBottom: "1px solid var(--fg)" }}>
            {t.contact.briefHeading}
          </h2>
          <ol style={{ listStyle: "none", margin: 0, padding: 0 }}>
            {BRIEF.map((b, i) => (
              <li
                key={b}
                className="flex items-baseline gap-5 py-3.5"
                style={{ borderBottom: "1px solid var(--rule)" }}
              >
                <span className="sounding" style={{ color: "var(--accent-ink)" }}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="ui text-[1rem]">{b}</span>
              </li>
            ))}
          </ol>
          <p className="prose mt-6" style={{ maxWidth: "52ch", fontSize: "1rem" }}>
            {t.contact.briefNote}
          </p>
        </div>

        <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
          {routes.map((r) => (
            <li key={r.label}>
              <a
                href={r.href}
                target={r.href.startsWith("mailto:") ? undefined : "_blank"}
                rel="noopener noreferrer"
                className="group block py-6"
                style={{ borderTop: "1px solid var(--rule)" }}
              >
                <div className="flex items-baseline justify-between gap-6">
                  <span className="sounding">{r.label}</span>
                  <span
                    className="ui text-[1.05rem] font-medium transition-colors duration-300 group-hover:text-[var(--accent-ink)] sm:text-[1.25rem]"
                    style={{ textAlign: "right", overflowWrap: "anywhere" }}
                  >
                    {r.detail}
                  </span>
                </div>
                <p className="prose mt-2.5" style={{ fontSize: "0.95rem", maxWidth: "42ch" }}>
                  {r.note}
                </p>
              </a>
            </li>
          ))}
          <li style={{ borderTop: "1px solid var(--rule)" }} className="py-6">
            <div className="sounding">{t.contact.based}</div>
            <div className="ui mt-1 text-[1.05rem]">{t.common.basedIn}</div>
            <p className="prose mt-2.5" style={{ fontSize: "0.95rem" }}>
              {t.contact.basedNote}
            </p>
          </li>
        </ul>
      </div>
    </div>
  );
}
