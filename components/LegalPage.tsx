import Link from "next/link";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { getGallery, hasGalleryImages } from "@/lib/gallery";

/** Gemeinsames Layout für Impressum & Datenschutz (Lesetypografie, dunkles Theme). */
export function LegalPage({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  children: React.ReactNode;
}) {
  return (
    <>
      {/* Navigation zeigt hier dieselben Punkte wie auf der Startseite. */}
      <Header hasGallery={hasGalleryImages(getGallery())} />
      <main id="main" className="pt-28 pb-20 sm:pt-36 sm:pb-28">
        <div className="container-x">
          <div className="mx-auto max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-hairline bg-surface/60 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-300">
              <span className="h-1.5 w-1.5 rounded-full bg-gold" />
              {eyebrow}
            </span>
            <h1 className="mt-5 font-display text-3xl font-extrabold leading-tight tracking-tight text-cream sm:text-4xl">
              {title}
            </h1>
            {intro && (
              <p className="mt-4 text-base leading-relaxed text-muted">{intro}</p>
            )}

            <div className="mt-12 space-y-10">{children}</div>

            <p className="mt-14 border-t border-hairline pt-6 text-sm">
              <Link
                href="/"
                className="font-semibold text-gold underline-offset-4 hover:underline"
              >
                ← Zurück zur Startseite
              </Link>
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

/** Abschnitt mit Überschrift – h2, damit die Gliederung sauber bleibt. */
export function LegalSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section>
      <h2 className="font-display text-xl font-bold text-cream sm:text-2xl">{title}</h2>
      <div className="mt-4 space-y-4 text-sm leading-relaxed text-muted">{children}</div>
    </section>
  );
}
