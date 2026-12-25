"use client";

/**
 * Replaces the root layout when even it fails, so it carries its own
 * document and inline styles. Bilingual, since the language cookie
 * may be what is broken.
 */
export default function GlobalError({ retry }: { error: Error & { digest?: string }; retry: () => void }) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: "100svh",
          display: "flex",
          alignItems: "center",
          padding: "2rem 1.25rem",
          fontFamily: "system-ui, -apple-system, Segoe UI, sans-serif",
          background: "#fafaf8",
          color: "#111",
        }}
      >
        <title>Meikavo Solutions</title>
        <div style={{ maxWidth: "34rem", margin: "0 auto" }}>
          <p style={{ fontWeight: 700, letterSpacing: "-0.02em", fontSize: "1.2rem" }}>meikavo.</p>
          <h1 style={{ fontSize: "clamp(1.9rem, 7vw, 3rem)", lineHeight: 1.05, letterSpacing: "-0.03em", margin: "2rem 0 1rem" }}>
            Something went wrong.
          </h1>
          <p style={{ lineHeight: 1.6, margin: 0 }}>The site failed to load. Please try again in a moment.</p>
          <p style={{ lineHeight: 1.6, margin: "0.5rem 0 0", color: "#555" }}>
            Situs gagal dimuat. Silakan coba lagi sebentar lagi.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", marginTop: "2rem" }}>
            <button
              type="button"
              onClick={() => retry()}
              style={{ font: "inherit", padding: "0.75rem 1.5rem", borderRadius: 999, border: "1.5px solid #111", background: "#8fc1ff", cursor: "pointer" }}
            >
              Try again · Coba lagi
            </button>
            <a href="/" style={{ padding: "0.75rem 1.5rem", borderRadius: 999, border: "1.5px solid #111", color: "inherit", textDecoration: "none" }}>
              Home · Beranda
            </a>
          </div>
        </div>
      </body>
    </html>
  );
}
