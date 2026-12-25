import Link from "next/link";
import Logo from "@/components/Logo";
import { getT } from "@/lib/i18n";

/**
 * Last-resort 404 for URLs outside the public site (the admin area, for one).
 * Public URLs land on app/(site)/not-found.tsx instead, with the full chrome.
 */
export default async function RootNotFound() {
  const { t } = await getT();
  return (
    <main className="shell flex min-h-[100svh] flex-col justify-center py-16">
      <Link href="/" aria-label="Meikavo Solutions">
        <Logo />
      </Link>
      <p className="sounding mt-14">404</p>
      <h1
        className="mt-3"
        style={{
          fontFamily: "var(--font-logo), var(--font-display)",
          fontWeight: 600,
          fontSize: "clamp(2.4rem, 8vw, 5.5rem)",
          letterSpacing: "-0.045em",
          lineHeight: 0.98,
          maxWidth: "14ch",
        }}
      >
        {t.notFound.title}
        <span style={{ color: "var(--accent-ink)" }}>.</span>
      </h1>
      <p className="prose mt-6" style={{ maxWidth: "44ch", fontSize: "1.1rem" }}>
        {t.notFound.body}
      </p>
      <Link
        href="/"
        className="ui mt-10 self-start rounded-full px-6 py-3 text-[0.95rem] font-medium"
        style={{ border: "1.5px solid var(--fg)" }}
      >
        {t.error.home} →
      </Link>
    </main>
  );
}
