import { CityBackground } from "./CityBackground";
import { Icon } from "./Icon";
import { heroFeatures, site } from "@/lib/content";

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden pt-28 pb-20"
    >
      <CityBackground />

      <div className="container-x">
        <div className="mx-auto max-w-4xl text-center">
          {/* Badge */}
          <span className="inline-flex animate-fade-in items-center gap-2 rounded-full border border-gold-600/40 bg-ink/60 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.18em] text-gold-300 backdrop-blur">
            <span className="h-2 w-2 animate-pulse rounded-full bg-gold" />
            Flexibel · Schnell · Zuverlässig
          </span>

          {/* Headline */}
          <h1 className="mt-7 animate-fade-up font-display text-[8.5vw] font-extrabold uppercase leading-[0.95] tracking-tight text-cream sm:text-5xl md:text-6xl lg:text-7xl">
            Umzug &amp; Möbelmontage
            <br />
            <span className="text-gold-gradient">im Siegerland</span>
          </h1>

          {/* Subline */}
          <p
            className="mx-auto mt-6 max-w-2xl animate-fade-up text-base leading-relaxed text-muted sm:text-lg"
            style={{ animationDelay: "120ms" }}
          >
            Professionelle Umzüge, fachgerechte Möbelmontage &amp; Transporte in
            Siegen, Netphen, Kreuztal, Olpe und Umgebung. Wir packen mit an –
            transparent und zum garantierten Festpreis.
          </p>

          {/* Feature-Chips */}
          <ul className="mx-auto mt-9 grid max-w-3xl grid-cols-2 gap-3 sm:grid-cols-3">
            {heroFeatures.map((f, i) => (
              <li
                key={f.label}
                className="flex animate-fade-up items-center gap-2.5 rounded-xl border border-hairline bg-surface/60 px-3.5 py-3 text-left backdrop-blur-sm"
                style={{ animationDelay: `${180 + i * 60}ms` }}
              >
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-gold/12 text-gold">
                  <Icon name={f.icon} className="h-[18px] w-[18px]" />
                </span>
                <span className="text-sm font-semibold text-cream">{f.label}</span>
              </li>
            ))}
          </ul>

          {/* CTAs */}
          <div
            className="mt-9 flex animate-fade-up flex-col items-center justify-center gap-3 sm:flex-row"
            style={{ animationDelay: "520ms" }}
          >
            <a
              href="#angebot"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold-gradient px-7 py-4 text-sm font-bold uppercase tracking-wide text-ink shadow-[0_10px_30px_-8px_rgba(244,197,24,0.65)] transition-transform hover:-translate-y-0.5 sm:w-auto"
            >
              Kostenloses Angebot
              <Icon
                name="arrow"
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
              />
            </a>
            <a
              href={site.phoneHref}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-hairline bg-surface/70 px-7 py-4 text-sm font-semibold text-cream backdrop-blur transition-colors hover:border-gold-600/60 hover:text-gold sm:w-auto"
            >
              <Icon name="phone" className="h-[18px] w-[18px] text-gold" />
              <span className="tabular-nums">{site.phoneDisplay}</span>
            </a>
          </div>

          {/* Trust */}
          <div
            className="mt-8 flex animate-fade-in flex-col items-center justify-center gap-x-6 gap-y-2 text-sm text-muted sm:flex-row"
            style={{ animationDelay: "640ms" }}
          >
            <span className="inline-flex items-center gap-1.5">
              <Icon name="check" className="h-4 w-4 text-gold" />
              Über 100 erfolgreiche Umzüge
            </span>
            <span className="hidden h-4 w-px bg-hairline-strong sm:block" />
            <span className="inline-flex items-center gap-1.5">
              <Icon name="check" className="h-4 w-4 text-gold" />
              Keine versteckten Kosten
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
