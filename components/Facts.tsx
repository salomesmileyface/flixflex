import { facts } from "@/lib/content";

/** Schmales Kennzahlen-Band – ersetzt die frühere Bewertungs-Sektion. */
export function Facts() {
  return (
    <section
      aria-label="FlexFix in Zahlen"
      className="border-y border-hairline bg-ink-soft/60 py-12 sm:py-14"
    >
      <div className="container-x">
        <dl className="mx-auto grid max-w-4xl grid-cols-2 gap-4 lg:grid-cols-4">
          {facts.map((f) => (
            <div
              key={f.label}
              className="rounded-2xl border border-hairline bg-surface/50 p-5 text-center"
            >
              <dt className="sr-only">{f.label}</dt>
              <dd>
                <span className="block font-display text-2xl font-extrabold text-gold sm:text-3xl">
                  {f.value}
                </span>
                <span className="mt-1 block text-xs text-muted">{f.label}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
