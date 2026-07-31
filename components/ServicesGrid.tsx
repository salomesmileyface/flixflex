"use client";

import { useRef, useState } from "react";
import { Icon } from "./Icon";
import { GalleryOverlay } from "./GalleryOverlay";
import { services, type GalleryCategory } from "@/lib/content";
import type { GalleryImage } from "@/lib/gallery";

export function ServicesGrid({
  gallery,
}: {
  gallery: Record<GalleryCategory, GalleryImage[]>;
}) {
  const [open, setOpen] = useState<GalleryCategory | null>(null);
  /** Auslöser merken, damit der Fokus nach dem Schließen zurückfindet. */
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const close = () => {
    setOpen(null);
    triggerRef.current?.focus();
  };

  return (
    <>
      <div className="mx-auto mt-14 grid max-w-4xl gap-4 md:grid-cols-2">
        {services.map((s) => {
          // Link nur, wenn für diese Kategorie tatsächlich Bilder vorliegen.
          const count = s.gallery ? gallery[s.gallery].length : 0;

          return (
            <article
              key={s.title}
              className="group flex flex-col rounded-2xl border border-hairline bg-surface/50 p-6 transition-all hover:-translate-y-1 hover:border-gold-600/50 hover:bg-surface"
            >
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-gold-gradient text-ink shadow-[0_6px_18px_-8px_rgba(244,197,24,0.7)]">
                  <Icon name={s.icon} className="h-5 w-5" />
                </span>
                <h3 className="font-display text-lg font-bold text-cream">
                  {s.title}
                </h3>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-muted">{s.text}</p>

              <ul className="mt-5 space-y-2 border-t border-hairline pt-5">
                {s.points.map((p) => (
                  <li key={p} className="flex items-center gap-2 text-sm text-cream/90">
                    <Icon name="check" className="h-4 w-4 shrink-0 text-gold" />
                    {p}
                  </li>
                ))}
              </ul>

              {s.gallery && count > 0 && (
                <button
                  type="button"
                  onClick={(e) => {
                    triggerRef.current = e.currentTarget;
                    setOpen(s.gallery!);
                  }}
                  className="mt-5 flex items-center gap-2 border-t border-hairline pt-5 text-sm font-semibold text-gold transition-colors hover:text-gold-300"
                >
                  <Icon name="image" className="h-4 w-4" />
                  Fotos ansehen
                  <span className="tabular-nums opacity-70">({count})</span>
                  <Icon
                    name="arrow"
                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  />
                </button>
              )}
            </article>
          );
        })}
      </div>

      {open && (
        <GalleryOverlay
          gallery={gallery}
          initialCategory={open}
          onClose={close}
        />
      )}
    </>
  );
}
