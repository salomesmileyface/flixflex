/**
 * Galerie-Bilder aus dem Dateisystem.
 *
 * ACHTUNG: Dieses Modul liest mit node:fs und darf ausschließlich aus
 * Server-Komponenten importiert werden. Ein "use client"-Modul würde es
 * samt Node-Abhängigkeiten ins Browser-Bundle ziehen.
 *
 * Die Startseite ist statisch vorgerendert – gelesen wird also einmal beim
 * Bauen, nicht bei jedem Aufruf. Neue Fotos erscheinen nach dem nächsten Build.
 */
import { readdirSync } from "node:fs";
import { extname, join } from "node:path";
import { galleryCategories, type GalleryCategory } from "./content";

export type GalleryImage = { src: string; alt: string };

const allowedExtensions = new Set([".jpg", ".jpeg", ".png", ".webp"]);

/**
 * Dateinamen sollen ohne Umlaute auskommen (Kodierungsprobleme in URLs).
 * Statt blind "ue"→"ü" zu ersetzen – das würde aus "neue" ein "neü" machen –
 * bekommen nur diese bekannten Wörter ihre Umlaute zurück.
 */
const umlautWords: Record<string, string> = {
  kueche: "Küche",
  kuechen: "Küchen",
  kuechenmontage: "Küchenmontage",
  moebel: "Möbel",
  moebelmontage: "Möbelmontage",
  moebelaufbau: "Möbelaufbau",
  umzuege: "Umzüge",
  schraenke: "Schränke",
  buero: "Büro",
  tuer: "Tür",
  tueren: "Türen",
  gaeste: "Gäste",
  gaestezimmer: "Gästezimmer",
  haenger: "Hänger",
  raeume: "Räume",
};

/**
 * "01-kuechenmontage-siegen.jpg" → "Küchenmontage Siegen"
 * Führende Nummer dient nur der Sortierung und fällt weg.
 */
function altFromFilename(file: string): string {
  const base = file.replace(/\.[^.]+$/, "").replace(/^\d+[-_\s]*/, "");

  return base
    .split(/[-_\s]+/)
    .filter(Boolean)
    .map(
      (word) =>
        umlautWords[word.toLowerCase()] ??
        word.charAt(0).toUpperCase() + word.slice(1)
    )
    .join(" ");
}

function readCategory(id: GalleryCategory): GalleryImage[] {
  const dir = join(process.cwd(), "public", "galerie", id);

  let files: string[];
  try {
    files = readdirSync(dir);
  } catch {
    // Ordner fehlt – Galerie bleibt für diese Kategorie leer, kein Build-Fehler.
    return [];
  }

  return files
    .filter((f) => allowedExtensions.has(extname(f).toLowerCase()))
    .sort((a, b) => a.localeCompare(b, "de"))
    .map((f) => ({
      src: `/galerie/${id}/${f}`,
      alt: altFromFilename(f),
    }));
}

/** Bilder je Kategorie. Leere Liste = die Leistungskarte zeigt keinen Link. */
export function getGallery(): Record<GalleryCategory, GalleryImage[]> {
  return Object.fromEntries(
    galleryCategories.map((c) => [c.id, readCategory(c.id)])
  ) as Record<GalleryCategory, GalleryImage[]>;
}

/** Liegt überhaupt ein Foto vor? Steuert Abschnitt und Navigationspunkt. */
export function hasGalleryImages(
  gallery: Record<GalleryCategory, GalleryImage[]>
): boolean {
  return galleryCategories.some((c) => gallery[c.id].length > 0);
}
