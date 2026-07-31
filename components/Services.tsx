import { SectionHeading } from "./SectionHeading";
import { Icon } from "./Icon";
import { ServicesGrid } from "./ServicesGrid";
import { getGallery } from "@/lib/gallery";

export function Services() {
  // Server-Komponente: liest die Bildordner beim Bauen und reicht
  // nur die fertige Liste an die Client-Komponente weiter.
  const gallery = getGallery();

  return (
    <section
      id="leistungen"
      className="relative border-y border-hairline bg-ink-soft/60 py-20 sm:py-28"
    >
      <div className="container-x">
        <SectionHeading
          eyebrow="Leistungen"
          title="Alles aus"
          highlight="einer Hand"
          text="Von der Planung über den Transport bis zur Montage – FlexFix übernimmt jeden Schritt Ihres Umzugs im Siegerland."
        />

        <ServicesGrid gallery={gallery} />

        <div className="mt-12 text-center">
          <a
            href="#angebot"
            className="group inline-flex items-center justify-center gap-2 rounded-full bg-gold-gradient px-7 py-4 text-sm font-bold uppercase tracking-wide text-ink shadow-[0_10px_30px_-8px_rgba(244,197,24,0.55)] transition-transform hover:-translate-y-0.5"
          >
            Jetzt Leistung anfragen
            <Icon
              name="arrow"
              className="h-4 w-4 transition-transform group-hover:translate-x-1"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
