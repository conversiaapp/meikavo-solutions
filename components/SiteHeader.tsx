"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Logo from "./Logo";
import Pill from "./Pill";
import ThemeToggle from "./ThemeToggle";
import LangToggle from "./LangToggle";
import { useLang } from "./LangProvider";

const NAV = [
  { href: "/", key: "home" },
  { href: "/services", key: "services" },
  { href: "/portfolio", key: "portfolio" },
  { href: "/team", key: "team" },
  { href: "/about", key: "about" },
] as const;

export default function SiteHeader() {
  const pathname = usePathname();
  const { t } = useLang();
  const nav = NAV.map((n) => ({ href: n.href, label: t.nav[n.key] }));
  const active = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/");
  const [open, setOpen] = useState(false);
  const [lifted, setLifted] = useState(false);

  useEffect(() => {
    const onScroll = () => setLifted(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock the page while the mobile sheet is open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Close the sheet if the window grows past the phone layout.
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = () => mq.matches && setOpen(false);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Solid while the menu is open, so the sheet and the bar read as one surface.
  const solid = open || lifted;

  return (
    <>
    {/* Fixed rather than sticky: iOS Safari drops sticky positioning when the
        page clips its horizontal overflow. The spacer keeps the bar's height
        in the flow so nothing slides under it. */}
    <div aria-hidden className="h-16 lg:h-[5.5rem]" />
    <header
      className="fixed inset-x-0 top-0 z-40 transition-colors duration-300"
      style={{
        background: open ? "var(--bg)" : solid ? "color-mix(in srgb, var(--bg) 88%, transparent)" : "transparent",
        backdropFilter: solid && !open ? "blur(10px)" : "none",
        WebkitBackdropFilter: solid && !open ? "blur(10px)" : "none",
        borderBottom: `1px solid ${solid ? "var(--rule)" : "transparent"}`,
      }}
    >
      <div className="shell flex h-16 items-center justify-between gap-3 lg:h-[5.5rem] lg:gap-6">
        <Link
          href="/"
          aria-label={t.common.homeAria}
          onClick={() => setOpen(false)}
        >
          {/* Smaller on phones, so the toggles and menu fit beside it. */}
          <span className="lg:hidden">
            <Logo size="md" />
          </span>
          <span className="hidden lg:inline">
            <Logo size="lg" />
          </span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex" aria-label={t.common.sectionsAria}>
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="ui trace text-[1.05rem] font-medium"
              style={{ color: active(item.href) ? "var(--fg)" : "var(--fg-soft)" }}
              aria-current={active(item.href) ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
          <LangToggle />
          <ThemeToggle />
          <Pill href="/contact" arrow>
            {t.common.startProject}
          </Pill>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3 lg:hidden">
        <LangToggle compact />
        <ThemeToggle />
        <button
          type="button"
          className="ui -mr-2 flex h-11 min-w-11 items-center justify-center gap-2 px-2 text-[0.875rem]"
          aria-expanded={open}
          aria-label={open ? t.common.close : t.common.menu}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          <span
            aria-hidden
            className="relative block h-[10px] w-[22px]"
            style={{ color: "var(--fg)" }}
          >
            <span
              className="absolute left-0 block h-[1.5px] w-full transition-transform duration-300"
              style={{
                background: "currentColor",
                top: 0,
                transform: open ? "translateY(4.25px) rotate(45deg)" : "none",
              }}
            />
            <span
              className="absolute left-0 block h-[1.5px] w-full transition-transform duration-300"
              style={{
                background: "currentColor",
                bottom: 0,
                transform: open ? "translateY(-4.25px) rotate(-45deg)" : "none",
              }}
            />
          </span>
          <span className="hidden sm:inline">{open ? t.common.close : t.common.menu}</span>
        </button>
        </div>
      </div>

      {/* Mobile sheet — fills the screen below the bar. */}
      {open ? (
        <div
          id="mobile-nav"
          className="sheet-in fixed inset-x-0 bottom-0 top-16 flex flex-col overflow-y-auto lg:hidden"
          style={{ background: "var(--bg)", overscrollBehavior: "contain" }}
        >
          <nav className="shell flex-1 pt-4" aria-label={t.common.sectionsAria}>
            <ol style={{ listStyle: "none", margin: 0, padding: 0 }}>
              {nav.map((item, i) => (
                <li key={item.href} style={{ borderBottom: "1px solid var(--rule)" }}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    aria-current={active(item.href) ? "page" : undefined}
                    className="group flex items-baseline gap-4 py-4"
                  >
                    <span className="sounding w-6 shrink-0" style={{ color: "var(--accent-ink)" }}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span
                      style={{
                        fontFamily: "var(--font-logo), var(--font-display)",
                        fontWeight: 600,
                        fontSize: "clamp(2rem, 9vw, 2.75rem)",
                        letterSpacing: "-0.04em",
                        lineHeight: 1,
                        color: active(item.href) ? "var(--accent-ink)" : "var(--fg)",
                      }}
                    >
                      {item.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
          </nav>
          <div className="shell pt-8" style={{ paddingBottom: "max(2rem, env(safe-area-inset-bottom))" }}>
            <p className="prose" style={{ fontSize: "1rem" }}>{t.common.contactLine}</p>
            <div className="mt-4" onClick={() => setOpen(false)}>
              <Pill href="/contact" arrow filled>
                {t.common.startProject}
              </Pill>
            </div>
            <p className="sounding mt-8">{t.common.basedIn}</p>
          </div>
        </div>
      ) : null}
    </header>
    </>
  );
}
