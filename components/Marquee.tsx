/**
 * Client and product names running across the page. The list is rendered
 * twice and the track moves by exactly half its width, so the loop is clean.
 * Pauses on hover; still under reduced motion (see globals.css).
 */
export default function Marquee({ items }: { items: string[] }) {
  const row = (hidden: boolean) => (
    <ul
      aria-hidden={hidden || undefined}
      className="flex shrink-0 items-center"
      style={{ listStyle: "none", margin: 0, padding: 0 }}
    >
      {items.map((item) => (
        <li key={item} className="flex items-center">
          <span
            className="whitespace-nowrap px-8 sm:px-12"
            style={{
              fontFamily: "var(--font-logo), var(--font-display)",
              fontWeight: 600,
              fontSize: "clamp(1.5rem, 3.2vw, 2.6rem)",
              letterSpacing: "-0.04em",
              color: "var(--fg)",
            }}
          >
            {item}
          </span>
          <span
            aria-hidden
            className="block h-2.5 w-2.5 shrink-0 rounded-full"
            style={{ background: "var(--accent-ink)" }}
          />
        </li>
      ))}
    </ul>
  );

  return (
    <div className="marquee py-8" style={{ borderTop: "1px solid var(--rule)", borderBottom: "1px solid var(--rule)" }}>
      <div className="marquee-track">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
