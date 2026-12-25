import Link from "next/link";
import { DrawLine, Reveal } from "./motion";

/**
 * The header every section opens with: a numbered eyebrow, the title, a
 * hairline that draws itself across, and an optional blurb and link.
 */
export default function SectionHead({
  eyebrow,
  title,
  blurb,
  action,
  as = "h2",
  id,
}: {
  eyebrow: string;
  title: React.ReactNode;
  blurb?: string;
  action?: { href: string; label: string };
  as?: "h1" | "h2";
  id?: string;
}) {
  const Tag = as;
  return (
    <div className="mb-12 sm:mb-16">
      <Reveal y={16}>
        <p className="sounding mb-4 flex items-center gap-3" style={{ color: "var(--accent-ink)", fontSize: "0.82rem" }}>
          <span aria-hidden className="block h-[2px] w-8" style={{ background: "var(--accent-ink)" }} />
          {eyebrow}
        </p>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
          <Tag
            id={id}
            style={{
              fontFamily: "var(--font-logo), var(--font-display)",
              fontWeight: 600,
              fontSize: as === "h1" ? "clamp(2.8rem, 7vw, 6rem)" : "clamp(2.2rem, 5vw, 4.25rem)",
              letterSpacing: "-0.05em",
              lineHeight: 1,
              maxWidth: "18ch",
            }}
          >
            {title}
          </Tag>
          {blurb || action ? (
            <div className="lg:max-w-[34rem] lg:pb-2">
              {blurb ? (
                <p className="prose" style={{ fontSize: "clamp(1.02rem, 1.3vw, 1.15rem)" }}>
                  {blurb}
                </p>
              ) : null}
              {action ? (
                <Link
                  href={action.href}
                  className="ui trace mt-4 inline-flex items-center gap-2 text-[1rem] font-medium"
                  style={{ color: "var(--fg)" }}
                >
                  {action.label} <span aria-hidden>→</span>
                </Link>
              ) : null}
            </div>
          ) : null}
        </div>
      </Reveal>
      <DrawLine className="mt-8 h-px w-full" style={{ background: "var(--rule)" }} />
    </div>
  );
}
