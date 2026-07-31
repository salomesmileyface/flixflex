"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Icon } from "./Icon";
import { galleryCategories, type GalleryCategory } from "@/lib/content";
import type { GalleryImage } from "@/lib/gallery";

type Props = {
  gallery: Record<GalleryCategory, GalleryImage[]>;
  /** Reiter, in dem das Overlay startet – kommt von der angeklickten Karte. */
  initialCategory: GalleryCategory;
  onClose: () => void;
};

export function GalleryOverlay({ gallery, initialCategory, onClose }: Props) {
  const [category, setCategory] = useState<GalleryCategory>(initialCategory);
  /** null = Raster, Zahl = Großansicht dieses Bildes. */
  const [lightbox, setLightbox] = useState<number | null>(null);

  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  const images = gallery[category] ?? [];
  const shown = galleryCategories.filter((c) => (gallery[c.id] ?? []).length > 0);

  const step = useCallback(
    (delta: number) =>
      setLightbox((i) =>
        i === null ? null : (i + delta + images.length) % images.length
      ),
    [images.length]
  );

  // Scroll sperren, solange das Overlay offen ist (Muster aus Header.tsx).
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  // Fokus hineinholen, beim Schließen setzt ServicesGrid ihn zurück.
  useEffect(() => {
    closeRef.current?.focus();
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        // Erst die Großansicht schließen, dann das Overlay.
        if (lightbox !== null) setLightbox(null);
        else onClose();
        return;
      }
      if (lightbox === null) return;
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox, step, onClose]);

  // Fokus im Dialog halten – sonst tabbt man hinter das Overlay.
  const onKeyDownTrap = (e: React.KeyboardEvent) => {
    if (e.key !== "Tab" || !dialogRef.current) return;

    const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
      'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])'
    );
    if (focusable.length === 0) return;

    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Bildergalerie"
      ref={dialogRef}
      onKeyDown={onKeyDownTrap}
      className="fixed inset-0 z-[60] flex flex-col bg-ink/95 backdrop-blur-md"
    >
      {/* Kopfzeile: Reiter + Schließen */}
      <div className="border-b border-hairline">
        <div className="container-x flex h-[72px] items-center justify-between gap-4">
          <div role="tablist" aria-label="Bereiche" className="flex gap-2">
            {shown.map((c) => {
              const active = c.id === category;
              return (
                <button
                  key={c.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setCategory(c.id);
                    setLightbox(null);
                  }}
                  className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                    active
                      ? "bg-gold-gradient text-ink"
                      : "border border-hairline text-muted hover:border-gold-600/60 hover:text-cream"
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

          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Galerie schließen"
            className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-hairline text-cream transition-colors hover:border-gold-600/60 hover:text-gold"
          >
            <Icon name="close" className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Raster */}
      <div className="flex-1 overflow-y-auto overscroll-contain py-8">
        <div className="container-x">
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {images.map((img, i) => (
              <li key={img.src}>
                <button
                  type="button"
                  onClick={() => setLightbox(i)}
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
        </div>
      </div>

      {/* Großansicht */}
      {lightbox !== null && images[lightbox] && (
        <div className="absolute inset-0 flex flex-col bg-ink/95">
          <div className="container-x flex h-[72px] shrink-0 items-center justify-between gap-4">
            <span className="text-sm tabular-nums text-muted">
              {lightbox + 1} / {images.length}
            </span>
            <button
              type="button"
              onClick={() => setLightbox(null)}
              aria-label="Großansicht schließen"
              className="grid h-11 w-11 place-items-center rounded-full border border-hairline text-cream transition-colors hover:border-gold-600/60 hover:text-gold"
            >
              <Icon name="close" className="h-5 w-5" />
            </button>
          </div>

          <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 pb-6">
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

          <p className="container-x shrink-0 pb-6 text-center text-sm text-muted">
            {images[lightbox].alt}
          </p>
        </div>
      )}
    </div>
  );
}
