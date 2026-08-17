"use client";

import { useState } from "react";
import Link from "next/link";
import { Icon } from "./Icon";
import { services, site } from "@/lib/content";

type Status = "idle" | "sending" | "sent" | "error";

export function ContactSection() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    // Vor dem ersten await greifen – danach ist currentTarget null.
    const form = e.currentTarget;
    const formData = new FormData(form);

    // Honeypot: Nur Bots füllen dieses Feld aus. Wir melden Erfolg,
    // versenden aber nichts.
    if (formData.get("botcheck")) {
      form.reset();
      setStatus("sent");
      return;
    }

    formData.append("access_key", site.web3formsKey);
    formData.append("subject", `Neue Anfrage über ${site.url}`);
    formData.append("from_name", site.legalName);

    setStatus("sending");
    setError(null);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });
      const data = await response.json().catch(() => null);

      if (response.ok && data?.success) {
        form.reset();
        setStatus("sent");
      } else {
        setError(
          data?.message ??
            "Die Anfrage konnte nicht gesendet werden. Bitte versuchen Sie es erneut."
        );
        setStatus("error");
      }
    } catch {
      setError(
        "Verbindung fehlgeschlagen. Bitte prüfen Sie Ihre Internetverbindung – oder rufen Sie uns einfach an."
      );
      setStatus("error");
    }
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
            {status === "sent" ? (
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
                  onClick={() => setStatus("idle")}
                  className="mt-6 text-sm font-semibold text-gold underline-offset-4 hover:underline"
                >
                  Weitere Anfrage senden
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Honeypot für Web3Forms – für Menschen unsichtbar. */}
                <input
                  type="checkbox"
                  name="botcheck"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="hidden"
                />
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Name" name="name" autoComplete="name" required />
                  <Field
                    label="Telefon"
                    name="telefon"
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
                    htmlFor="leistung"
                    className="mb-1.5 block text-sm font-medium text-cream"
                  >
                    Gewünschte Leistung
                  </label>
                  <select
                    id="leistung"
                    name="leistung"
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
                    name="von"
                    placeholder="z. B. 57072 Siegen"
                  />
                  <Field
                    label="Nach (PLZ / Ort)"
                    name="nach"
                    placeholder="z. B. 57250 Netphen"
                  />
                </div>
                <Field label="Wunschtermin" name="wunschtermin" type="date" />
                <div>
                  <label
                    htmlFor="nachricht"
                    className="mb-1.5 block text-sm font-medium text-cream"
                  >
                    Nachricht
                  </label>
                  <textarea
                    id="nachricht"
                    name="nachricht"
                    rows={3}
                    placeholder="Wohnungsgröße, Etage, Besonderheiten …"
                    className="w-full rounded-xl border border-hairline bg-ink-soft/70 px-4 py-3 text-sm text-cream placeholder:text-faint focus:border-gold-600"
                  />
                </div>

                <label className="flex items-start gap-2.5 text-xs text-muted">
                  <input
                    type="checkbox"
                    name="datenschutz"
                    value="Zugestimmt"
                    required
                    className="mt-0.5 h-4 w-4 shrink-0 accent-[var(--color-gold)]"
                  />
                  <span>
                    Ich stimme zu, dass meine Angaben zur Bearbeitung meiner Anfrage
                    verwendet und dafür über unseren Dienstleister Web3Forms
                    übermittelt werden. Weitere Informationen in der{" "}
                    <Link
                      href="/datenschutz"
                      className="font-semibold text-gold underline-offset-2 hover:underline"
                    >
                      Datenschutzerklärung
                    </Link>
                    .
                  </span>
                </label>

                {status === "error" && error && (
                  <p
                    role="alert"
                    className="flex items-start gap-2 rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-200"
                  >
                    <Icon name="close" className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>
                      {error} Alternativ erreichen Sie uns unter{" "}
                      <a
                        href={site.phoneHref}
                        className="font-semibold underline underline-offset-2"
                      >
                        {site.phoneDisplay}
                      </a>
                      .
                    </span>
                  </p>
                )}

                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="group flex w-full items-center justify-center gap-2 rounded-full bg-gold-gradient px-6 py-4 text-sm font-bold uppercase tracking-wide text-ink shadow-[0_10px_30px_-8px_rgba(244,197,24,0.6)] transition-transform hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
                >
                  {status === "sending" ? "Wird gesendet …" : "Angebot anfordern"}
                  <Icon
                    name={status === "sending" ? "clock" : "arrow"}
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
