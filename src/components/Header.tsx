"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { Dictionary, Locale } from "@/i18n";
import { localeNames, locales } from "@/i18n";
import { PAGES, localisedPath, whatsappLink, defaultWhatsAppMessage } from "@/lib/site";
import { GlobeIcon, WhatsAppIcon } from "./Icons";

export function Header({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  const routerPath = usePathname() ?? "/";
  const pathname = routerPath.startsWith(`/${locale}`)
    ? routerPath.slice(`/${locale}`.length) || "/"
    : routerPath;

  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const langRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        setLangOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (!langOpen) return;
    const onClick = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) setLangOpen(false);
    };
    window.addEventListener("mousedown", onClick);
    return () => window.removeEventListener("mousedown", onClick);
  }, [langOpen]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const solid = scrolled || menuOpen;

  const langSwitchHref = (target: Locale) =>
    target === locale ? undefined : localisedPath(target, pathname);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:bg-brown focus:px-4 focus:py-2 focus:text-paper"
      >
        Skip to content
      </a>

      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          solid
            ? "border-b border-line/70 bg-paper/95 backdrop-blur-md"
            : "border-b border-transparent bg-gradient-to-b from-brown/45 to-transparent"
        }`}
      >
        <div className="mx-auto flex w-full max-w-[1240px] items-center justify-between gap-4 px-5 py-4 sm:px-8 lg:px-12">
          <Link
            href={localisedPath(locale, "/")}
            className="group flex shrink-0 flex-col leading-none"
            aria-label={`${dict.business.name} — ${dict.nav.home}`}
          >
            <span
              className={`font-display text-[1.35rem] tracking-[0.01em] transition-colors sm:text-[1.5rem] ${
                solid ? "text-brown" : "text-paper"
              }`}
            >
              {dict.business.shortName}
            </span>
            <span
              className={`mt-1 text-[0.5625rem] font-semibold uppercase tracking-[0.26em] transition-colors ${
                solid ? "text-gold-deep" : "text-sand"
              }`}
            >
              {dict.business.kicker}
            </span>
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
            {PAGES.map((page) => {
              const active = pathname === page.href;
              return (
                <Link
                  key={page.key}
                  href={localisedPath(locale, page.href)}
                  aria-current={active ? "page" : undefined}
                  className={`relative text-[0.6875rem] font-semibold uppercase tracking-[0.16em] transition-colors ${
                    solid
                      ? active
                        ? "text-gold-deep"
                        : "text-brown/70 hover:text-brown"
                      : active
                        ? "text-sand"
                        : "text-paper/80 hover:text-paper"
                  }`}
                >
                  {dict.nav[page.key]}
                  <span
                    aria-hidden="true"
                    className={`absolute -bottom-1.5 left-0 h-px bg-gold transition-all duration-300 ${
                      active ? "w-full" : "w-0"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <div ref={langRef} className="relative">
              <button
                type="button"
                onClick={() => setLangOpen((v) => !v)}
                aria-haspopup="listbox"
                aria-expanded={langOpen}
                aria-label={dict.nav.language}
                className={`inline-flex items-center gap-2 border px-3 py-2 text-[0.6875rem] font-semibold uppercase tracking-[0.16em] transition-colors ${
                  solid
                    ? "border-line text-brown hover:border-gold hover:text-gold-deep"
                    : "border-paper/30 text-paper hover:border-paper/70"
                }`}
              >
                <GlobeIcon className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">{localeNames[locale].label}</span>
                <span className="sm:hidden">{localeNames[locale].short}</span>
                <svg
                  viewBox="0 0 24 24"
                  className={`h-3 w-3 transition-transform duration-300 ${langOpen ? "rotate-180" : ""}`}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  aria-hidden="true"
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </button>

              <ul
                role="listbox"
                aria-label={dict.nav.language}
                aria-hidden={!langOpen}
                className={`absolute right-0 top-[calc(100%+8px)] z-50 w-44 border border-line bg-paper shadow-[0_20px_50px_-20px_rgba(45,36,30,0.4)] transition-all duration-200 ${
                  langOpen
                    ? "visible translate-y-0 opacity-100"
                    : "pointer-events-none invisible -translate-y-1 opacity-0"
                }`}
              >
                  {locales.map((code) => {
                    const href = langSwitchHref(code);
                    const isCurrent = code === locale;
                    const itemClass = `flex w-full items-center justify-between px-4 py-2.5 text-left text-sm transition-colors ${
                      isCurrent ? "bg-cream text-gold-deep" : "text-brown hover:bg-cream"
                    }`;
                    return (
                      <li key={code} role="option" aria-selected={isCurrent}>
                        {href ? (
                          <Link
                            href={href}
                            className={itemClass}
                            lang={code}
                            {...({ hreflang: code } as Record<string, string>)}
                          >
                            <span>{localeNames[code].label}</span>
                            <span className="text-[0.625rem] uppercase tracking-[0.18em] text-muted">
                              {localeNames[code].short}
                            </span>
                          </Link>
                        ) : (
                          <span className={itemClass} aria-current="true">
                            <span>{localeNames[code].label}</span>
                            <span className="text-[0.625rem] uppercase tracking-[0.18em] text-muted">
                              {localeNames[code].short}
                            </span>
                          </span>
                        )}
                      </li>
                    );
                  })}
              </ul>
            </div>

            <a
              href={whatsappLink(defaultWhatsAppMessage())}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={dict.ui.whatsappUs}
              className={`inline-flex h-[38px] w-[38px] items-center justify-center border transition-colors ${
                solid
                  ? "border-line text-brown hover:border-gold hover:text-gold-deep"
                  : "border-paper/30 text-paper hover:border-paper/70"
              }`}
            >
              <WhatsAppIcon className="h-4 w-4" />
            </a>

            <Link
              href={localisedPath(locale, "/contact")}
              className={`hidden px-6 py-2.5 text-[0.6875rem] font-semibold uppercase tracking-[0.16em] transition-all duration-300 sm:inline-block ${
                solid
                  ? "bg-brown text-paper hover:bg-gold-deep"
                  : "bg-paper text-brown hover:bg-sand"
              }`}
            >
              {dict.nav.book}
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label={dict.nav.openMenu}
              aria-expanded={menuOpen}
              className={`inline-flex h-[38px] w-[38px] flex-col items-center justify-center gap-[5px] border transition-colors lg:hidden ${
                solid
                  ? "border-line text-brown hover:border-gold"
                  : "border-paper/30 text-paper hover:border-paper/70"
              }`}
            >
              <span className="block h-px w-4 bg-current" />
              <span className="block h-px w-4 bg-current" />
              <span className="block h-px w-2.5 self-center bg-current" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile / tablet overlay menu */}
      <div
        className={`fixed inset-0 z-[60] lg:hidden ${menuOpen ? "" : "pointer-events-none"}`}
        aria-hidden={!menuOpen}
      >
        <div
          className={`absolute inset-0 bg-brown/60 transition-opacity duration-400 ${
            menuOpen ? "opacity-100" : "opacity-0"
          }`}
          onClick={() => setMenuOpen(false)}
        />
        <div
          className={`absolute inset-y-0 right-0 flex w-[min(88vw,380px)] flex-col bg-paper transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            menuOpen ? "translate-x-0" : "translate-x-full"
          }`}
          role="dialog"
          aria-modal="true"
          aria-label={dict.nav.menu}
        >
          <div className="flex items-center justify-between border-b border-line px-6 py-4">
            <span className="font-display text-xl text-brown">{dict.business.shortName}</span>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label={dict.nav.closeMenu}
              className="inline-flex h-9 w-9 items-center justify-center border border-line text-brown transition-colors hover:border-gold hover:text-gold-deep"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            </button>
          </div>

          <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-6 py-6">
            <ul className="space-y-1">
              {PAGES.map((page, i) => {
                const active = pathname === page.href;
                return (
                  <li key={page.key} className="border-b border-line/70">
                    <Link
                      href={localisedPath(locale, page.href)}
                      onClick={() => setMenuOpen(false)}
                      aria-current={active ? "page" : undefined}
                      className="flex items-baseline justify-between gap-4 py-4 transition-colors hover:text-gold-deep"
                    >
                      <span
                        className={`font-display text-[1.6rem] leading-tight ${
                          active ? "text-gold-deep" : "text-brown"
                        }`}
                      >
                        {dict.nav[page.key]}
                      </span>
                      <span className="text-[0.625rem] tracking-[0.2em] text-muted">
                        0{i + 1}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="mt-8">
              <p className="eyebrow mb-3 text-gold-deep">{dict.nav.language}</p>
              <div className="flex flex-wrap gap-2">
                {locales.map((code) => {
                  const href = langSwitchHref(code);
                  const cls = `border px-3 py-2 text-[0.6875rem] font-semibold uppercase tracking-[0.14em] transition-colors ${
                    code === locale
                      ? "border-gold bg-cream text-gold-deep"
                      : "border-line text-brown hover:border-gold"
                  }`;
                  return href ? (
                    <Link
                      key={code}
                      href={href}
                      className={cls}
                      lang={code}
                      {...({ hreflang: code } as Record<string, string>)}
                    >
                      {localeNames[code].label}
                    </Link>
                  ) : (
                    <span key={code} className={cls} aria-current="true">
                      {localeNames[code].label}
                    </span>
                  );
                })}
              </div>
            </div>
          </nav>

          <div className="space-y-3 border-t border-line px-6 py-5">
            <Link
              href={localisedPath(locale, "/contact")}
              onClick={() => setMenuOpen(false)}
              className="block bg-brown px-6 py-3.5 text-center text-[0.6875rem] font-semibold uppercase tracking-[0.18em] text-paper transition-colors hover:bg-gold-deep"
            >
              {dict.nav.book}
            </Link>
            <a
              href={whatsappLink(defaultWhatsAppMessage())}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 border border-line px-6 py-3.5 text-[0.6875rem] font-semibold uppercase tracking-[0.18em] text-brown transition-colors hover:border-gold hover:text-gold-deep"
            >
              <WhatsAppIcon className="h-4 w-4" />
              {dict.ui.whatsappUs}
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
