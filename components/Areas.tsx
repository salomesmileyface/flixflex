import { SectionHeading } from "./SectionHeading";
import { Icon } from "./Icon";
import { areas } from "@/lib/content";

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
        </ul>

        <p className="mx-auto mt-10 max-w-2xl text-center text-sm text-muted">
          Ihr Ort ist nicht dabei? Wir fahren auch über das Siegerland hinaus –{" "}
          <a
            href="#angebot"
            className="font-semibold text-gold underline-offset-4 hover:underline"
          >
            fragen Sie einfach an
          </a>
          .
        </p>
      </div>
    </section>
  );
}
