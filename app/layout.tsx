import type { Metadata, Viewport } from "next";
import { Sora } from "next/font/google";
import "./globals.css";
import { getT, getLang } from "@/lib/i18n";

/**
 * The root layout is deliberately bare: the document shell, the theme, and
 * nothing else. The public site's header, footer and cursor live in
 * app/(site)/layout.tsx so the admin area does not inherit them.
 */

/** The logo typeface. Exposed as --font-logo; the body stays Tahoma. */
const sora = Sora({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-logo",
  display: "swap",
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export async function generateMetadata(): Promise<Metadata> {
  const { lang, t } = await getT();
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: t.meta.title, template: "%s — Meikavo Solutions" },
    description: t.meta.description,
    openGraph: {
      title: t.meta.title,
      description: t.meta.ogDescription,
      siteName: "Meikavo Solutions",
      type: "website",
      locale: lang === "id" ? "id_ID" : "en_US",
    },
    robots: { index: true, follow: true },
  };
}

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const lang = await getLang();
  return (
    <html lang={lang} className={sora.variable} suppressHydrationWarning>
      <body>
        {/* Light is the default. A reader who chose dark gets it before
            first paint, so there is no white flash on the way in. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem("theme");if(t==="dark"){document.documentElement.setAttribute("data-theme","dark")}}catch(e){}`,
          }}
        />
        {children}
      </body>
    </html>
  );
}
