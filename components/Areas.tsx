import { SectionHeading } from "./SectionHeading";
import { Icon } from "./Icon";
import { areas, site } from "@/lib/content";

export function Areas() {
  return (
    <section id="einsatzgebiete" className="relative py-20 sm:py-28">
      <div className="pointer-events-none absolute left-1/2 top-24 -z-10 h-72 w-72 -translate-x-1/2 rounded-full bg-gold/8 blur-[100px]" />

      <div className="container-x">
        <SectionHeading
          eyebrow="Einsatzgebiete"
          title="Umzug & Möbelmontage im"
          highlight="ganzen Siegerland"
          text="Von unserem Standort in Mudersbach fahren wir den Kreis Altenkirchen, den Kreis Siegen-Wittgenstein, den Kreis Olpe und den Lahn-Dill-Kreis an – jede Leistung in jedem Ort: vom kompletten Umzug bis zur einzelnen Küchenmontage."
        />

        <ul className="mx-auto mt-12 grid max-w-4xl grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-4">
          {areas.map((a) => (
            <li
              key={a}
              className="flex items-start gap-2 rounded-xl border border-hairline bg-surface/50 px-3.5 py-3 transition-colors hover:border-gold-600/50"
            >
              <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <span>
                <span className="block text-sm font-semibold text-cream">{a}</span>
                <span className="block text-[11px] leading-snug text-faint">
                  Umzug &amp; Möbelmontage
                </span>
              </span>
            </li>
          ))}

          {/* Steht bewusst in der Liste: hier sucht man seinen Ort und findet ihn nicht. */}
          <li className="rounded-xl border border-dashed border-gold-600/50 bg-gold/5 transition-colors hover:border-gold hover:bg-gold/10">
            <a
              href="#angebot"
              className="flex h-full items-center gap-2 px-3.5 py-3 text-left"
            >
              <Icon name="route" className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <span>
                <span className="block text-sm font-semibold text-gold">
                  Ihr Ort fehlt?
                </span>
                <span className="block text-[11px] leading-snug text-gold-300/70">
                  Einfach anfragen
                </span>
              </span>
            </a>
          </li>
        </ul>

        <div className="mx-auto mt-10 max-w-2xl rounded-2xl border border-gold-600/40 bg-surface/60 p-6 text-center sm:p-8">
          <span className="mx-auto grid h-11 w-11 place-items-center rounded-xl bg-gold/12 text-gold">
            <Icon name="route" className="h-5 w-5" />
          </span>

          <h3 className="mt-4 font-display text-lg font-bold text-cream sm:text-xl">
            Ihr Ort ist nicht dabei?
          </h3>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-muted">
            Kein Problem – die Liste zeigt nur unsere häufigsten Einsatzorte. Wir
            fahren auch darüber hinaus, und Umzüge aus der Region heraus
            übernehmen wir ebenfalls auf Anfrage. Sagen Sie uns einfach, wo Sie
            wohnen und wohin es gehen soll – Sie erhalten Ihr Angebot zum
            Festpreis.
          </p>

          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href="#angebot"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold-gradient px-6 py-3.5 text-sm font-bold uppercase tracking-wide text-ink shadow-[0_10px_30px_-8px_rgba(244,197,24,0.55)] transition-transform hover:-translate-y-0.5 sm:w-auto"
            >
              Standort anfragen
              <Icon
                name="arrow"
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
              />
            </a>
            <a
              href={site.phoneHref}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-hairline bg-surface/70 px-6 py-3.5 text-sm font-semibold text-cream transition-colors hover:border-gold-600/60 hover:text-gold sm:w-auto"
            >
              <Icon name="phone" className="h-4 w-4 text-gold" />
              <span className="tabular-nums">{site.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
