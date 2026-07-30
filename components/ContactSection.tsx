"use client";

import { useState } from "react";
import Link from "next/link";
import { Icon } from "./Icon";
import { services, site } from "@/lib/content";

export function ContactSection() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // Demo-Handler: Hier eine echte Anbindung ergänzen –
    // z. B. POST auf eine Next.js Route Handler / einen E-Mail-Dienst.
    setSent(true);
  }

  return (
    <section
      id="angebot"
      className="relative overflow-hidden border-t border-hairline py-20 sm:py-28"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-64 bg-[radial-gradient(60%_100%_at_50%_0%,rgba(244,197,24,0.12),transparent_70%)]" />

      <div className="container-x">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Info */}
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-hairline bg-surface/60 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-300">
              <span className="h-1.5 w-1.5 rounded-full bg-gold" />
              Kostenloses Angebot
            </span>
            <h2 className="mt-5 font-display text-3xl font-extrabold leading-tight tracking-tight text-cream sm:text-4xl md:text-[2.6rem]">
              Jetzt <span className="text-gold-gradient">Festpreis</span> anfordern
            </h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-muted">
              Schildern Sie uns kurz Ihr Vorhaben – Sie erhalten innerhalb von 24
              Stunden ein transparentes, unverbindliches Angebot für Ihren Umzug
              im Siegerland.
            </p>

            <ul className="mt-8 space-y-4">
              <li>
                <a
                  href={site.phoneHref}
                  className="flex items-center gap-4 rounded-2xl border border-hairline bg-surface/50 p-4 transition-colors hover:border-gold-600/50"
                >
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-gold/12 text-gold">
                    <Icon name="phone" className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block text-xs text-faint">Telefon</span>
                    <span className="block font-semibold text-cream">
                      {site.phoneDisplay}
                    </span>
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="flex items-center gap-4 rounded-2xl border border-hairline bg-surface/50 p-4 transition-colors hover:border-gold-600/50"
                >
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-gold/12 text-gold">
                    <Icon name="headset" className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block text-xs text-faint">E-Mail</span>
                    <span className="block font-semibold text-cream">{site.email}</span>
                  </span>
                </a>
              </li>
            </ul>

            <p className="mt-6 flex items-center gap-2 text-sm text-muted">
              <Icon name="clock" className="h-4 w-4 text-gold" />
              {site.openingHours}
            </p>
            <p className="mt-2 flex items-center gap-2 text-sm text-muted">
              <Icon name="route" className="h-4 w-4 text-gold" />
              Einsatzgebiet: {site.areaServed}
            </p>
          </div>

          {/* Formular */}
          <div className="rounded-2xl border border-hairline bg-surface/50 p-6 sm:p-8">
            {sent ? (
              <div className="flex h-full flex-col items-center justify-center py-10 text-center">
                <span className="grid h-16 w-16 place-items-center rounded-full bg-gold/12 text-gold">
                  <Icon name="check" className="h-8 w-8" />
                </span>
                <h3 className="mt-5 font-display text-xl font-bold text-cream">
                  Vielen Dank!
                </h3>
                <p className="mt-2 max-w-sm text-sm text-muted">
                  Ihre Anfrage ist eingegangen. Wir melden uns innerhalb von 24
                  Stunden mit Ihrem persönlichen Festpreis-Angebot.
                </p>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="mt-6 text-sm font-semibold text-gold underline-offset-4 hover:underline"
                >
                  Weitere Anfrage senden
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Name" name="name" autoComplete="name" required />
                  <Field
                    label="Telefon"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    required
                  />
                </div>
                <Field
                  label="E-Mail"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                />
                <div>
                  <label
                    htmlFor="service"
                    className="mb-1.5 block text-sm font-medium text-cream"
                  >
                    Gewünschte Leistung
                  </label>
                  <select
                    id="service"
                    name="service"
                    defaultValue={services[0].title}
                    className="w-full rounded-xl border border-hairline bg-ink-soft/70 px-4 py-3 text-sm text-cream focus:border-gold-600 [color-scheme:dark]"
                  >
                    {services.map((s) => (
                      <option key={s.title} value={s.title}>
                        {s.title}
                      </option>
                    ))}
                    <option value="Sonstiges">Sonstiges / Beratung</option>
                  </select>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field
                    label="Von (PLZ / Ort)"
                    name="from"
                    placeholder="z. B. 57072 Siegen"
                  />
                  <Field
                    label="Nach (PLZ / Ort)"
                    name="to"
                    placeholder="z. B. 57250 Netphen"
                  />
                </div>
                <Field label="Wunschtermin" name="date" type="date" />
                <div>
                  <label
                    htmlFor="message"
                    className="mb-1.5 block text-sm font-medium text-cream"
                  >
                    Nachricht
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={3}
                    placeholder="Wohnungsgröße, Etage, Besonderheiten …"
                    className="w-full rounded-xl border border-hairline bg-ink-soft/70 px-4 py-3 text-sm text-cream placeholder:text-faint focus:border-gold-600"
                  />
                </div>

                <label className="flex items-start gap-2.5 text-xs text-muted">
                  <input
                    type="checkbox"
                    required
                    className="mt-0.5 h-4 w-4 shrink-0 accent-[var(--color-gold)]"
                  />
                  <span>
                    Ich stimme zu, dass meine Angaben zur Bearbeitung meiner Anfrage
                    verwendet werden. Es erfolgt keine Weitergabe an Dritte. Weitere
                    Informationen in der{" "}
                    <Link
                      href="/datenschutz"
                      className="font-semibold text-gold underline-offset-2 hover:underline"
                    >
                      Datenschutzerklärung
                    </Link>
                    .
                  </span>
                </label>

                <button
                  type="submit"
                  className="group flex w-full items-center justify-center gap-2 rounded-full bg-gold-gradient px-6 py-4 text-sm font-bold uppercase tracking-wide text-ink shadow-[0_10px_30px_-8px_rgba(244,197,24,0.6)] transition-transform hover:-translate-y-0.5"
                >
                  Angebot anfordern
                  <Icon
                    name="arrow"
                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  autoComplete,
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  autoComplete?: string;
  placeholder?: string;
}) {
  return (
    <div>
      <label htmlFor={name} className="mb-1.5 block text-sm font-medium text-cream">
        {label}
        {required && <span className="text-gold"> *</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        autoComplete={autoComplete}
        placeholder={placeholder}
        className="w-full rounded-xl border border-hairline bg-ink-soft/70 px-4 py-3 text-sm text-cream placeholder:text-faint focus:border-gold-600 [color-scheme:dark]"
      />
    </div>
  );
}
