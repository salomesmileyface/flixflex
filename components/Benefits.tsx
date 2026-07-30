import { SectionHeading } from "./SectionHeading";
import { Icon } from "./Icon";
import { benefits } from "@/lib/content";

export function Benefits() {
  return (
    <section id="vorteile" className="relative py-20 sm:py-28">
      <div className="container-x">
        <SectionHeading
          eyebrow="Warum FlexFix"
          title="Ihr Umzug in besten"
          highlight="Händen"
          text="Sechs gute Gründe, warum Kundinnen und Kunden im Siegerland uns ihren Umzug und ihre Montage anvertrauen."
        />

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((b) => (
            <article
              key={b.title}
              className="group relative overflow-hidden rounded-2xl border border-hairline bg-surface/50 p-6 transition-colors hover:border-gold-600/50"
            >
              <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-gold/5 blur-2xl transition-opacity group-hover:bg-gold/10" />
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-gold/12 text-gold">
                <Icon name={b.icon} className="h-6 w-6" />
              </span>
              <h3 className="mt-5 font-display text-lg font-bold text-cream">
                {b.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{b.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
