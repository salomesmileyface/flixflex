import { SectionHeading } from "./SectionHeading";
import { Icon } from "./Icon";
import { services } from "@/lib/content";

export function Services() {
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

        <div className="mx-auto mt-14 grid max-w-4xl gap-4 md:grid-cols-2">
          {services.map((s) => (
            <article
              key={s.title}
              className="group flex flex-col rounded-2xl border border-hairline bg-surface/50 p-6 transition-all hover:-translate-y-1 hover:border-gold-600/50 hover:bg-surface"
            >
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-gold-gradient text-ink shadow-[0_6px_18px_-8px_rgba(244,197,24,0.7)]">
                  <Icon name={s.icon} className="h-5 w-5" />
                </span>
                <h3 className="font-display text-lg font-bold text-cream">
                  {s.title}
                </h3>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-muted">{s.text}</p>

              <ul className="mt-5 space-y-2 border-t border-hairline pt-5">
                {s.points.map((p) => (
                  <li key={p} className="flex items-center gap-2 text-sm text-cream/90">
                    <Icon name="check" className="h-4 w-4 shrink-0 text-gold" />
                    {p}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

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
