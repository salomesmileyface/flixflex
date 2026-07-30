import Image from "next/image";
import skyline from "@/public/skyline-nacht.jpg";

/**
 * Hintergrund der Hero-Section: Skyline-Foto zur blauen Stunde.
 * Darüber liegen Scrim, Gold-Glow und Vignette, damit Headline und
 * CTAs auf dem Foto sicher lesbar bleiben.
 *
 * Bildquelle: Foto von Sarowar Hussain, Pexels-Lizenz.
 * https://www.pexels.com/de-de/foto/stadt-dammerung-skyline-gebaude-5574333/
 * Nachweis steht im Impressum – bei Bildtausch bitte dort mit anpassen.
 */
export function CityBackground() {
  return (
    <div
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      aria-hidden="true"
    >
      {/* Foto – LCP-Element, daher vorgeladen */}
      <Image
        src={skyline}
        alt=""
        fill
        preload
        placeholder="blur"
        sizes="100vw"
        className="scale-[1.02] object-cover object-[50%_58%]"
      />

      {/* Grunddämpfung, damit das Foto nicht mit der Typo konkurriert */}
      <div className="absolute inset-0 bg-ink/65" />

      {/* Vertikaler Verlauf: dunkel unter dem Header, dunkel zum Content hin */}
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,11,14,0.90)_0%,rgba(10,11,14,0.48)_32%,rgba(10,11,14,0.62)_70%,var(--color-ink)_100%)]" />

      {/* Gold-Glow am Horizont – greift den Marken-Akzent auf */}
      <div className="absolute inset-0 bg-[radial-gradient(55%_45%_at_50%_72%,rgba(244,197,24,0.13),transparent_70%)]" />

      {/* Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_45%,transparent_30%,rgba(10,11,14,0.75)_100%)]" />
    </div>
  );
}
