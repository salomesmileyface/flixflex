import { SectionHeading } from "./SectionHeading";
import { GalleryBrowser } from "./GalleryBrowser";
import { getGallery, hasGalleryImages } from "@/lib/gallery";

/**
 * Abschnitt "Fertige Aufträge" – Fotos abgeschlossener Umzüge und Montagen.
 * Server-Komponente: liest die Bildordner beim Bauen, die Interaktion
 * (Reiter, Großansicht) übernimmt GalleryBrowser.
 */
export function Gallery() {
  const gallery = getGallery();

  // Ohne Fotos gar kein Abschnitt – ein leeres Raster wirkt wie ein Fehler.
  if (!hasGalleryImages(gallery)) return null;

  return (
    <section
      id="fertige-auftraege"
      className="relative border-y border-hairline bg-ink-soft/60 py-20 sm:py-28"
    >
      <div className="container-x">
        <SectionHeading
          eyebrow="Galerie"
          title="Fertige"
          highlight="Aufträge"
          text="Ein Einblick in unsere Arbeit: abgeschlossene Umzüge und Möbelmontagen aus dem Siegerland. Klicken Sie ein Bild an, um es größer zu sehen."
        />

        <GalleryBrowser gallery={gallery} />
      </div>
    </section>
  );
}
