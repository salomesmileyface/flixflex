"use client";

import { useState } from "react";
import { SectionHeading } from "./SectionHeading";
import { Icon } from "./Icon";
import { faqs, site } from "@/lib/content";

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="relative py-20 sm:py-28">
      <div className="container-x">
        <SectionHeading
          eyebrow="FAQ"
          title="Häufige"
          highlight="Fragen"
          text="Sie haben weitere Fragen? Rufen Sie uns an – wir beraten Sie gern persönlich."
        />

        <div className="mx-auto mt-12 max-w-3xl space-y-3">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div
                key={f.q}
                className={`overflow-hidden rounded-2xl border transition-colors ${
                  isOpen
                    ? "border-gold-600/50 bg-surface/60"
                    : "border-hairline bg-surface/40"
                }`}
              >
                <h3>
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${i}`}
                    id={`faq-trigger-${i}`}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  >
                    <span className="font-display text-base font-bold text-cream sm:text-lg">
                      {f.q}
                    </span>
                    <span
                      className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border transition-all ${
                        isOpen
                          ? "rotate-180 border-gold bg-gold text-ink"
                          : "border-hairline text-gold"
                      }`}
                    >
                      <Icon name="arrow" className="h-4 w-4 rotate-90" />
                    </span>
                  </button>
                </h3>
                <div
                  id={`faq-panel-${i}`}
                  role="region"
                  aria-labelledby={`faq-trigger-${i}`}
                  hidden={!isOpen}
                  className="px-6 pb-6 text-sm leading-relaxed text-muted"
                >
                  {f.a}
                </div>
              </div>
            );
          })}
        </div>

        <p className="mt-10 text-center text-sm text-muted">
          Noch Fragen?{" "}
          <a
            href={site.phoneHref}
            className="font-semibold text-gold underline-offset-4 hover:underline"
          >
            {site.phoneDisplay}
          </a>{" "}
          – {site.openingHours}
        </p>
      </div>
    </section>
  );
}
