import Link from "next/link";
import { Logo } from "./Logo";
import { Icon } from "./Icon";
import { areas, legalNav, services, site, visibleNav } from "@/lib/content";
import { getGallery, hasGalleryImages } from "@/lib/gallery";

export function Footer() {
  const year = 2026; // Build-Zeit-Konstante; bei Bedarf dynamisch ersetzen

  // Server-Komponente: kann den Bildbestand direkt prüfen.
  const items = visibleNav(hasGalleryImages(getGallery()));

  return (
    <footer className="border-t border-hairline bg-ink-soft/70">
      <div className="container-x py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Marke */}
          <div className="lg:col-span-1">
            <Logo />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
              {site.description}
            </p>
            <a
              href={site.phoneHref}
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-cream hover:text-gold"
            >
              <Icon name="phone" className="h-4 w-4 text-gold" />
              {site.phoneDisplay}
            </a>
          </div>

          {/* Navigation */}
          <nav aria-label="Footer-Navigation">
            <h2 className="text-sm font-bold text-cream">Navigation</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {items.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="text-muted hover:text-gold">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Leistungen */}
          <div>
            <h2 className="text-sm font-bold text-cream">Leistungen</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {services.map((s) => (
                <li key={s.title}>
                  <Link href="/#leistungen" className="text-muted hover:text-gold">
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Kontakt */}
          <div>
            <h2 className="text-sm font-bold text-cream">Kontakt</h2>
            <address className="mt-4 space-y-2.5 text-sm not-italic text-muted">
              <p>
                {site.legalName}
                <br />
                Inhaber: {site.owner}
              </p>
              <p>
                {site.address.street}
                <br />
                {site.address.postalCode} {site.address.city}
              </p>
              <p>
                <a href={`mailto:${site.email}`} className="hover:text-gold">
                  {site.email}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Icon name="clock" className="h-4 w-4 text-gold" />
                {site.openingHours}
              </p>
              <p className="flex items-center gap-2">
                <Icon name="route" className="h-4 w-4 text-gold" />
                {site.areaServed}
              </p>
            </address>
          </div>
        </div>

        {/* Einsatzgebiete (lokales SEO) */}
        <p className="mt-12 border-t border-hairline pt-6 text-xs leading-relaxed text-faint">
          <span className="font-semibold text-muted">Umzug &amp; Möbelmontage in: </span>
          <Link href="/#einsatzgebiete" className="hover:text-gold">
            {areas.join(" · ")}
          </Link>{" "}
          und Umgebung.
        </p>

        <div className="mt-6 flex flex-col items-center justify-between gap-4 text-xs text-faint sm:flex-row">
          <p>
            © {year} {site.legalName}. Alle Rechte vorbehalten.
          </p>
          <ul className="flex items-center gap-5">
            {legalNav.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-gold">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
