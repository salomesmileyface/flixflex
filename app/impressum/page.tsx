import type { Metadata } from "next";
import { LegalPage, LegalSection } from "@/components/LegalPage";
import { site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Impressum",
  description: `Impressum und Anbieterkennzeichnung von ${site.legalName}, Inhaber ${site.owner}, ${site.address.postalCode} ${site.address.city}.`,
  alternates: { canonical: "/impressum" },
};

export default function ImpressumPage() {
  return (
    <LegalPage
      eyebrow="Rechtliches"
      title="Impressum"
      intro="Angaben gemäß § 5 Digitale-Dienste-Gesetz (DDG)."
    >
      <LegalSection title="Anbieter">
        <address className="not-italic">
          <p className="font-semibold text-cream">{site.legalName}</p>
          <p>Inhaber: {site.owner}</p>
          <p className="mt-2">
            {site.address.street}
            <br />
            {site.address.postalCode} {site.address.city}
          </p>
          <p className="mt-2">Rechtsform: {site.legalForm}</p>
        </address>
      </LegalSection>

      <LegalSection title="Kontakt">
        <p>
          Telefon:{" "}
          <a href={site.phoneHref} className="text-gold hover:underline">
            {site.phoneDisplay}
          </a>
          <br />
          E-Mail:{" "}
          <a href={`mailto:${site.email}`} className="text-gold hover:underline">
            {site.email}
          </a>
        </p>
        <p>Erreichbarkeit: {site.openingHours}</p>
      </LegalSection>

      {/*
        TODO (bitte prüfen und ergänzen, falls zutreffend):
        - Umsatzsteuer-Identifikationsnummer nach § 27 a UStG, sofern vorhanden
          (bei Kleinunternehmerregelung nach § 19 UStG entfällt die Angabe).
        - Zuständige Aufsichtsbehörde, falls für den Güterkraftverkehr eine
          Erlaubnis nach § 3 GüKG erforderlich ist (Fahrzeuge über 3,5 t zGG).
      */}

      <LegalSection title="Verantwortlich für den Inhalt">
        <p>
          {site.owner}, {site.address.street}, {site.address.postalCode}{" "}
          {site.address.city}
        </p>
      </LegalSection>

      <LegalSection title="Verbraucherstreitbeilegung">
        <p>
          Wir sind nicht verpflichtet und nicht bereit, an Streitbeilegungsverfahren
          vor einer Verbraucherschlichtungsstelle teilzunehmen.
        </p>
      </LegalSection>

      <LegalSection title="Haftung für Inhalte">
        <p>
          Als Diensteanbieter sind wir für eigene Inhalte auf diesen Seiten nach den
          allgemeinen Gesetzen verantwortlich. Wir sind jedoch nicht verpflichtet,
          übermittelte oder gespeicherte fremde Informationen zu überwachen oder nach
          Umständen zu forschen, die auf eine rechtswidrige Tätigkeit hinweisen.
        </p>
        <p>
          Die Inhalte dieser Website werden mit größtmöglicher Sorgfalt erstellt. Für
          die Richtigkeit, Vollständigkeit und Aktualität können wir jedoch keine
          Gewähr übernehmen. Angaben zu Leistungen und Preisen sind unverbindlich und
          stellen kein rechtlich bindendes Angebot dar.
        </p>
      </LegalSection>

      <LegalSection title="Haftung für Links">
        <p>
          Unser Angebot enthält gegebenenfalls Links zu externen Websites Dritter, auf
          deren Inhalte wir keinen Einfluss haben. Für diese fremden Inhalte können wir
          keine Gewähr übernehmen. Für die Inhalte der verlinkten Seiten ist stets der
          jeweilige Anbieter oder Betreiber verantwortlich. Bei Bekanntwerden von
          Rechtsverstößen entfernen wir solche Links unverzüglich.
        </p>
      </LegalSection>

      <LegalSection title="Urheberrecht">
        <p>
          Die durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten
          unterliegen dem deutschen Urheberrecht. Vervielfältigung, Bearbeitung,
          Verbreitung und jede Art der Verwertung außerhalb der Grenzen des
          Urheberrechts bedürfen der schriftlichen Zustimmung des jeweiligen Autors
          bzw. Erstellers. Downloads und Kopien dieser Seite sind nur für den privaten,
          nicht kommerziellen Gebrauch gestattet.
        </p>
        <p>
          Soweit die Inhalte auf dieser Seite nicht vom Betreiber erstellt wurden,
          werden die Urheberrechte Dritter beachtet und entsprechend gekennzeichnet
          (siehe Bildnachweis).
        </p>
      </LegalSection>

      <LegalSection title="Bildnachweis">
        <p>
          Skyline-Aufnahme im Seitenkopf: Foto von Sarowar Hussain,{" "}
          <a
            href="https://www.pexels.com/de-de/foto/stadt-dammerung-skyline-gebaude-5574333/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gold hover:underline"
          >
            Pexels
          </a>
          .
        </p>
      </LegalSection>
    </LegalPage>
  );
}
