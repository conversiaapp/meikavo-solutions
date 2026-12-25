import Image from "next/image";
import Link from "next/link";
import { TEAM, initials } from "@/lib/team";
import { Reveal } from "./motion";
import { getT } from "@/lib/i18n";
import { lMember } from "@/lib/localize";

/** The team as a row of portrait tiles. Used on /team and /about. */
export default async function TeamGrid() {
  const { lang, t } = await getT();
  const team = TEAM.map((m) => lMember(m, lang));
  return (
    <ul
      className="grid grid-cols-2 gap-x-5 gap-y-12 md:grid-cols-3 lg:grid-cols-5"
      style={{ listStyle: "none", margin: 0, padding: 0 }}
    >
      {team.map((m, i) => (
        <Reveal as="li" key={m.slug} delay={i * 0.08}>
          <Link href={`/team/${m.slug}`} className="lift group block">
            <div
              className="relative aspect-[4/5] overflow-hidden"
              style={{
                background: m.portrait ? "var(--disc)" : "var(--fill)",
                border: "1px solid var(--rule)",
                borderRadius: 10,
              }}
            >
              {m.portrait ? (
                <Image
                  src={m.portrait}
                  alt={t.team.portraitAlt(m.name)}
                  fill
                  sizes="(max-width: 768px) 50vw, 20vw"
                  className={`${m.portrait.endsWith(".svg") ? "object-contain object-bottom" : "object-cover object-top"} transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]`}
                />
              ) : (
                <span
                  aria-hidden
                  className="absolute inset-0 flex items-center justify-center transition-colors duration-300 group-hover:text-[var(--accent-ink)]"
                  style={{
                    fontFamily: "var(--font-logo), var(--font-display)",
                    fontWeight: 600,
                    fontSize: "clamp(3rem, 6vw, 4.5rem)",
                    letterSpacing: "-0.05em",
                    color: "var(--fg-faint)",
                  }}
                >
                  {initials(m.name)}
                </span>
              )}
              <span
                aria-hidden
                className="absolute right-3 bottom-3 flex h-9 w-9 scale-75 items-center justify-center rounded-full opacity-0 transition-all duration-300 group-hover:scale-100 group-hover:opacity-100"
                style={{ background: "var(--accent)", color: "var(--on-accent)" }}
              >
                →
              </span>
            </div>
            <h3 className="ui mt-4 text-[1.1rem] font-semibold leading-snug transition-colors duration-300 group-hover:text-[var(--accent-ink)] sm:text-[1.2rem]">
              {m.name}
            </h3>
            <p className="sounding mt-1.5">{m.pending ? t.team.comingSoon : m.role}</p>
          </Link>
        </Reveal>
      ))}
    </ul>
  );
}
