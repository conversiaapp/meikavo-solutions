import Link from "next/link";
import { getProfile } from "@/lib/queries";
import Pill from "./Pill";
import Logo from "./Logo";
import { getT } from "@/lib/i18n";

type Item = { href: string; label: string; external?: boolean };

const PRODUCTS: Item[] = [
  { href: "https://conversia.digital/", label: "Conversia", external: true },
  { href: "https://www.bantoo.digital/", label: "Bantoo", external: true },
];

function Column({ heading, items }: { heading: string; items: Item[] }) {
  return (
    <div>
      <h2 className="sounding mb-4 pb-2" style={{ borderBottom: "1px solid var(--rule)" }}>
        {heading}
      </h2>
      <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
        {items.map((item) => {
          const className = "ui trace text-[0.95rem]";
          const style = { color: "var(--fg-soft)" };
          return (
            <li key={item.label} className="py-1.5">
              {item.external ? (
                <a href={item.href} target="_blank" rel="noopener noreferrer" className={className} style={style}>
                  {item.label}
                </a>
              ) : (
                <Link href={item.href} className={className} style={style}>
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default async function SiteFooter() {
  const profile = getProfile();
  const { t } = await getT();
  const WORK: Item[] = [
    { href: "/services", label: t.nav.services },
    { href: "/services#process", label: t.nav.process },
    { href: "/portfolio", label: t.nav.portfolio },
    { href: "/portfolio#clients", label: t.nav.clientWork },
  ];
  const COMPANY: Item[] = [
    { href: "/about", label: t.nav.about },
    { href: "/team", label: t.nav.team },
    { href: "/contact", label: t.nav.contact },
  ];
  return (
    <footer
      className="relative z-10 mt-28 sm:mt-36"
      style={{ background: "var(--bg-deep)", borderTop: "1px solid var(--rule)" }}
    >
      <div className="shell py-16 sm:py-20">
        <div className="grid grid-cols-2 gap-x-8 gap-y-12 sm:grid-cols-3 lg:grid-cols-[minmax(0,1.4fr)_repeat(3,minmax(0,0.6fr))] lg:gap-x-12 lg:gap-y-14">
          {/* The ask — full width on phones, the link columns pair up below it. */}
          <div className="col-span-2 sm:col-span-3 lg:col-span-1">
            <Logo descriptor />
            <p
              className="expanded mt-8"
              style={{ fontSize: "clamp(1.9rem, 4vw, 3rem)", maxWidth: "14ch" }}
            >
              {t.footer.ask}
            </p>
            <p className="prose mt-5" style={{ maxWidth: "36ch", fontSize: "1rem" }}>
              {t.footer.askBody}
            </p>
            <div className="mt-7">
              <Pill href={`mailto:${profile.email}`} arrow>
                {profile.email}
              </Pill>
            </div>
          </div>

          <Column heading={t.footer.work} items={WORK} />
          <Column heading={t.footer.company} items={COMPANY} />
          <Column heading={t.footer.products} items={PRODUCTS} />
        </div>

        <div
          className="sounding mt-12 flex flex-col gap-2 pt-6 sm:mt-16 sm:flex-row sm:items-center sm:justify-between"
          style={{ borderTop: "1px solid var(--rule)" }}
        >
          <span>© {new Date().getFullYear()} Meikavo Solutions — {t.common.basedIn}</span>
          <span>{t.common.tagline}</span>
        </div>
      </div>
    </footer>
  );
}
