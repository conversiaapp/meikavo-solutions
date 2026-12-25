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

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header
      className="sticky top-0 z-40 transition-colors duration-300"
      style={{
        background: lifted ? "color-mix(in srgb, var(--bg) 88%, transparent)" : "transparent",
        backdropFilter: lifted ? "blur(10px)" : "none",
        borderBottom: `1px solid ${lifted ? "var(--rule)" : "transparent"}`,
      }}
    >
      <div className="shell flex items-center justify-between gap-3 py-3.5 lg:gap-6 lg:py-5">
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
          className="ui flex h-[38px] items-center gap-2 px-1 text-[0.875rem]"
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

      {/* Mobile sheet */}
      <div
        id="mobile-nav"
        hidden={!open}
        className="lg:hidden"
        style={{
          borderTop: "1px solid var(--rule)",
          background: "var(--bg)",
          maxHeight: "calc(100dvh - 4rem)",
          overflowY: "auto",
        }}
      >
        <nav className="px-5 py-3 sm:px-8" aria-label={t.common.sectionsAria}>
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="ui block py-3.5 text-[1.35rem] font-medium"
              style={{ borderBottom: "1px solid var(--rule)" }}
            >
              {item.label}
            </Link>
          ))}
          <div className="mt-6 mb-4" onClick={() => setOpen(false)}>
            <Pill href="/contact" arrow>
              {t.common.startProject}
            </Pill>
          </div>
        </nav>
      </div>
    </header>
  );
}
