/**
 * The Meikavo logo.
 *
 * The mark is an M drawn as one continuous line on a rounded tile, with its
 * middle joint set as a sky-blue node — systems connected through one point,
 * which is the job. The wordmark is Sora, lowercase, semibold, tightly
 * tracked, closed by the same accent dot the site has always used.
 *
 * Sora is loaded once in app/layout.tsx and exposed as --font-logo, so this
 * component works in server and client components alike.
 */
export function LogoMark({ size = 28, title }: { size?: number; title?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      style={{ display: "block", flexShrink: 0 }}
    >
      <rect width="32" height="32" rx="8" fill="var(--fg)" />
      <path
        d="M8.5 23V9.5L16 17.5L23.5 9.5V23"
        fill="none"
        stroke="var(--bg)"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="16" cy="17.5" r="3.1" fill="var(--accent)" stroke="var(--fg)" strokeWidth="1.2" />
    </svg>
  );
}

export default function Logo({
  size = "md",
  descriptor = false,
}: {
  size?: "sm" | "md" | "lg";
  /** Adds "solutions" after the wordmark, set lighter. */
  descriptor?: boolean;
}) {
  const scale = { sm: 0.85, md: 1, lg: 1.2 }[size];
  return (
    <span
      className="inline-flex items-center"
      style={{ gap: `${0.55 * scale}rem`, lineHeight: 1 }}
    >
      <LogoMark size={Math.round(28 * scale)} />
      <span
        style={{
          fontFamily: "var(--font-logo), var(--font-display)",
          fontWeight: 600,
          fontSize: `${1.32 * scale}rem`,
          letterSpacing: "-0.045em",
          color: "var(--fg)",
          fontStretch: "normal",
        }}
      >
        meikavo
        <span style={{ color: "var(--accent-ink)" }}>.</span>
        {descriptor ? (
          <span
            style={{
              fontWeight: 400,
              marginLeft: "0.3em",
              letterSpacing: "-0.02em",
              color: "var(--fg-soft)",
            }}
          >
            solutions
          </span>
        ) : null}
      </span>
    </span>
  );
}
