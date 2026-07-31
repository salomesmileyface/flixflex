"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Logo } from "./Logo";
import { Icon } from "./Icon";
import { site, visibleNav } from "@/lib/content";

export function Header({ hasGallery = false }: { hasGallery?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  // Galerie-Punkt nur zeigen, wenn der Abschnitt auch existiert.
  const items = visibleNav(hasGallery);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Body-Scroll sperren, wenn das Mobil-Menü offen ist
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-hairline bg-ink/85 backdrop-blur-md"
          : "border-b border-transparent bg-gradient-to-b from-ink/70 to-transparent"
      }`}
    >
      <nav
        aria-label="Hauptnavigation"
        className="container-x flex h-[72px] items-center justify-between gap-4"
      >
        <Link href="/" aria-label={`${site.name} – Startseite`}>
          <Logo />
        </Link>

        {/* Desktop-Navigation */}
        <ul className="hidden items-center gap-1 lg:flex">
          {items.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
                  item.icon
                    ? "text-gold hover:text-gold-300"
                    : "text-muted hover:text-cream"
                }`}
              >
                {item.icon && <Icon name={item.icon} className="h-4 w-4" />}
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Rechte Seite */}
        <div className="flex items-center gap-2.5">
          <a
            href={site.phoneHref}
            className="hidden items-center gap-2 rounded-full border border-hairline bg-surface/70 px-3.5 py-2 text-sm font-semibold text-cream transition-colors hover:border-gold-600/60 hover:text-gold sm:inline-flex"
          >
            <Icon name="phone" className="h-4 w-4 text-gold" />
            <span className="tabular-nums">{site.phoneDisplay}</span>
          </a>

          <Link
            href="/#angebot"
            className="hidden rounded-full bg-gold-gradient px-4 py-2.5 text-xs font-bold uppercase tracking-wide text-ink shadow-[0_6px_20px_-6px_rgba(244,197,24,0.6)] transition-transform hover:-translate-y-0.5 sm:inline-block"
          >
            Angebot anfordern
          </Link>

          {/* Mobil-Umschalter */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Menü schließen" : "Menü öffnen"}
            className="grid h-11 w-11 place-items-center rounded-full border border-hairline bg-surface/70 text-cream lg:hidden"
          >
            <span className="relative block h-4 w-5">
              <span
                className={`absolute left-0 h-0.5 w-5 bg-current transition-all ${
                  open ? "top-1.5 rotate-45" : "top-0"
                }`}
              />
              <span
                className={`absolute left-0 top-1.5 h-0.5 w-5 bg-current transition-opacity ${
                  open ? "opacity-0" : "opacity-100"
                }`}
              />
              <span
                className={`absolute left-0 h-0.5 w-5 bg-current transition-all ${
                  open ? "top-1.5 -rotate-45" : "top-3"
                }`}
              />
            </span>
          </button>
        </div>
      </nav>

      {/* Mobil-Menü */}
      <div
        id="mobile-menu"
        className={`lg:hidden ${open ? "block" : "hidden"} border-t border-hairline bg-ink/95 backdrop-blur-md`}
      >
        <ul className="container-x flex flex-col py-4">
          {items.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex items-center gap-2.5 rounded-xl px-2 py-3 text-base font-medium text-cream hover:bg-surface"
              >
                {item.icon && <Icon name={item.icon} className="h-5 w-5 text-gold" />}
                {item.label}
              </Link>
            </li>
          ))}
          <li className="mt-3 flex flex-col gap-2.5">
            <a
              href={site.phoneHref}
              onClick={() => setOpen(false)}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-hairline bg-surface px-4 py-3 text-sm font-semibold text-cream"
            >
              <Icon name="phone" className="h-4 w-4 text-gold" />
              {site.phoneDisplay}
            </a>
            <Link
              href="/#angebot"
              onClick={() => setOpen(false)}
              className="rounded-full bg-gold-gradient px-4 py-3 text-center text-sm font-bold uppercase tracking-wide text-ink"
            >
              Angebot anfordern
            </Link>
          </li>
        </ul>
      </div>
    </header>
  );
}
