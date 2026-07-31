"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Icon } from "./Icon";
import {
  galleryCategories,
  galleryTabId,
  type GalleryCategory,
} from "@/lib/content";
import type { GalleryImage } from "@/lib/gallery";

/** Blättert im Kreis: hinter dem letzten Bild kommt wieder das erste. */
const wrap = (i: number, delta: number, len: number) => (i + delta + len) % len;

export function GalleryBrowser({
  gallery,
}: {
  gallery: Record<GalleryCategory, GalleryImage[]>;
}) {
  const shown = galleryCategories.filter((c) => gallery[c.id].length > 0);
  const [category, setCategory] = useState<GalleryCategory>(shown[0].id);
  /** null = kein Bild vergrößert. */
  const [lightbox, setLightbox] = useState<number | null>(null);

  const images = gallery[category];

  // Kein useCallback: der React Compiler memoisiert selbst.
  const step = (delta: number) =>
    setLightbox((i) => (i === null ? null : wrap(i, delta, images.length)));

  // Aus den Leistungskarten kommt der passende Reiter über die Adresszeile.
  useEffect(() => {
    const applyHash = () => {
      const hash = window.location.hash;
      const match = galleryCategories.find((c) => hash === `#${galleryTabId(c.id)}`);
      if (match && gallery[match.id].length > 0) setCategory(match.id);
    };

    applyHash();
    window.addEventListener("hashchange", applyHash);
    return () => window.removeEventListener("hashchange", applyHash);
  }, [gallery]);

  // Scroll sperren und Tastatur belegen, solange ein Bild groß ist.
  useEffect(() => {
    if (lightbox === null) return;

    document.body.style.overflow = "hidden";

    // Bewusst nicht über `step`: das würde den Effekt bei jedem Rendern neu
    // aufsetzen, und ein useCallback verträgt sich nicht mit React Compiler.
    const move = (delta: number) =>
      setLightbox((i) => (i === null ? null : wrap(i, delta, images.length)));

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
      if (e.key === "ArrowRight") move(1);
      if (e.key === "ArrowLeft") move(-1);
    };
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [lightbox, images.length]);

  return (
    <>
      {/* Reiter – nur Kategorien mit Bildern */}
      {shown.length > 1 && (
        <div
          role="tablist"
          aria-label="Art des Auftrags"
          className="mt-10 flex flex-wrap justify-center gap-2.5"
        >
          {shown.map((c) => {
            const active = c.id === category;
            return (
              <button
                key={c.id}
                id={galleryTabId(c.id)}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCategory(c.id)}
                className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${
                  active
                    ? "bg-gold-gradient text-ink"
                    : "border border-hairline bg-surface/50 text-muted hover:border-gold-600/60 hover:text-cream"
                }`}
              >
                {c.label}
                <span className="ml-1.5 tabular-nums opacity-70">
                  {gallery[c.id].length}
                </span>
              </button>
            );
          })}
        </div>
      )}

      {/* Nur eine Kategorie: unsichtbarer Anker, damit der Karten-Link greift */}
      {shown.length === 1 && (
        <span id={galleryTabId(shown[0].id)} className="sr-only" />
      )}

      {/* Raster */}
      <ul className="mx-auto mt-10 grid max-w-5xl grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {images.map((img, i) => (
          <li key={img.src}>
            <button
              type="button"
              onClick={() => setLightbox(i)}
              aria-label={`${img.alt} vergrößern`}
              className="group relative block aspect-square w-full overflow-hidden rounded-2xl border border-hairline transition-colors hover:border-gold-600/60"
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(min-width:1024px) 25vw, (min-width:640px) 33vw, 50vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </button>
          </li>
        ))}
      </ul>

      {/* Großansicht */}
      {lightbox !== null && images[lightbox] && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={images[lightbox].alt}
          className="fixed inset-0 z-[60] flex flex-col bg-ink/95 backdrop-blur-md"
        >
          <div className="container-x flex h-[72px] shrink-0 items-center justify-between gap-4">
            <span className="text-sm tabular-nums text-muted">
              {lightbox + 1} / {images.length}
            </span>
            <button
              type="button"
              autoFocus
              onClick={() => setLightbox(null)}
              aria-label="Ansicht schließen"
              className="grid h-11 w-11 place-items-center rounded-full border border-hairline text-cream transition-colors hover:border-gold-600/60 hover:text-gold"
            >
              <Icon name="close" className="h-5 w-5" />
            </button>
          </div>

          <div className="relative flex min-h-0 flex-1 items-center justify-center px-4">
            <Image
              key={images[lightbox].src}
              src={images[lightbox].src}
              alt={images[lightbox].alt}
              fill
              sizes="100vw"
              className="object-contain p-2"
            />

            {images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => step(-1)}
                  aria-label="Vorheriges Bild"
                  className="absolute left-2 grid h-12 w-12 place-items-center rounded-full border border-hairline bg-ink/70 text-cream backdrop-blur transition-colors hover:border-gold-600/60 hover:text-gold sm:left-6"
                >
                  <Icon name="arrow" className="h-5 w-5 rotate-180" />
                </button>
                <button
                  type="button"
                  onClick={() => step(1)}
                  aria-label="Nächstes Bild"
                  className="absolute right-2 grid h-12 w-12 place-items-center rounded-full border border-hairline bg-ink/70 text-cream backdrop-blur transition-colors hover:border-gold-600/60 hover:text-gold sm:right-6"
                >
                  <Icon name="arrow" className="h-5 w-5" />
                </button>
              </>
            )}
          </div>

          <p className="container-x shrink-0 py-6 text-center text-sm text-muted">
            {images[lightbox].alt}
          </p>
        </div>
      )}
    </>
  );
}
