import Link from "next/link";
import { getT } from "@/lib/i18n";

export default async function NotFound() {
  const { t } = await getT();
  const ROUTES = [
    { href: "/", label: t.nav.home },
    { href: "/services", label: t.nav.services },
    { href: "/portfolio", label: t.nav.portfolio },
    { href: "/team", label: t.nav.team },
    { href: "/contact", label: t.nav.contact },
  ];
  return (
    <div className="shell pt-16 pb-10 sm:pt-24">
      <h1
        style={{
          fontFamily: "var(--font-logo), var(--font-display)",
          fontWeight: 600,
          fontSize: "clamp(3rem, 9vw, 7.5rem)",
          letterSpacing: "-0.05em",
          lineHeight: 0.95,
          maxWidth: "12ch",
        }}
      >
        {t.notFound.title}<span style={{ color: "var(--accent-ink)" }}>.</span>
      </h1>
      <p className="prose mt-7" style={{ maxWidth: "42ch", fontSize: "1.15rem" }}>
        {t.notFound.body}
      </p>
      <ul className="mt-12 max-w-xl" style={{ listStyle: "none", margin: "3rem 0 0", padding: 0 }}>
        {ROUTES.map((r) => (
          <li key={r.href}>
            <Link href={r.href} className="group flex items-baseline justify-between gap-6 py-4" style={{ borderTop: "1px solid var(--rule)" }}>
              <span className="ui text-[1.2rem] font-medium transition-colors duration-300 group-hover:text-[var(--accent-ink)]">{r.label}</span>
              <span aria-hidden>→</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
