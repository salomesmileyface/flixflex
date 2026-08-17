import type { Metadata } from "next";
import { LegalPage, LegalSection } from "@/components/LegalPage";
import { site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Datenschutzerklärung",
  description: `Informationen zur Verarbeitung personenbezogener Daten nach Art. 13 DSGVO bei ${site.legalName}.`,
  alternates: { canonical: "/datenschutz" },
};

export default function DatenschutzPage() {
  return (
    <LegalPage
      eyebrow="Rechtliches"
      title="Datenschutzerklärung"
      intro="Wir verarbeiten Ihre personenbezogenen Daten ausschließlich nach den Vorgaben der Datenschutz-Grundverordnung (DSGVO). Nachfolgend informieren wir Sie nach Art. 13 DSGVO darüber, welche Daten wir erheben und wofür wir sie verwenden."
    >
      <LegalSection title="1. Verantwortlicher">
        <address className="not-italic">
          <p className="font-semibold text-cream">{site.legalName}</p>
          <p>Inhaber: {site.owner}</p>
          <p className="mt-2">
            {site.address.street}
            <br />
            {site.address.postalCode} {site.address.city}
          </p>
          <p className="mt-2">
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
        </address>
        <p>
          Ein Datenschutzbeauftragter ist gesetzlich nicht erforderlich und wurde nicht
          bestellt. Bei Fragen zum Datenschutz wenden Sie sich bitte direkt an die oben
          genannten Kontaktdaten.
        </p>
      </LegalSection>

      <LegalSection title="2. Hosting und Server-Logfiles">
        {/* AVV Vercel: https://vercel.com/legal/dpa – gilt automatisch mit Abschluss
            des Nutzungsvertrags, keine Unterschrift nötig. DPF-Zertifizierung:
            https://vercel.com/kb/guide/is-vercel-certified-under-dpf */}
        <p>
          Diese Website wird bei der Vercel Inc., 440 N Barranca Ave #4133, Covina,
          CA 91723, USA, gehostet. Vercel ist als Auftragsverarbeiter nach Art. 28
          DSGVO für uns tätig. Beim Aufruf der Seiten erhebt der Server automatisch
          Daten, die Ihr Browser übermittelt: IP-Adresse, Datum und Uhrzeit des
          Zugriffs, aufgerufene Seite, übertragene Datenmenge, Referrer-URL sowie
          Browser- und Betriebssystemtyp.
        </p>
        <p>
          Diese Daten sind technisch erforderlich, um die Website auszuliefern, ihre
          Stabilität und Sicherheit zu gewährleisten und Missbrauch aufzuklären.
          Rechtsgrundlage ist unser berechtigtes Interesse an einem sicheren und
          zuverlässigen Betrieb (Art. 6 Abs. 1 lit. f DSGVO). Eine Zusammenführung
          dieser Daten mit anderen Datenquellen findet nicht statt.
        </p>
        <p>
          Da Vercel seinen Sitz in den USA hat, können dabei personenbezogene Daten in
          die USA übermittelt werden. Vercel ist unter dem EU-US Data Privacy Framework
          zertifiziert; für Übermittlungen an zertifizierte US-Unternehmen besteht ein
          Angemessenheitsbeschluss der EU-Kommission (Art. 45 DSGVO). Ergänzend sind im
          Auftragsverarbeitungsvertrag mit Vercel die Standardvertragsklauseln der
          EU-Kommission einbezogen.
        </p>
      </LegalSection>

      <LegalSection title="3. Anfrageformular">
        <p>
          Wenn Sie uns über das Formular auf dieser Website ein Angebot anfragen,
          verarbeiten wir die von Ihnen eingegebenen Angaben: Name, Telefonnummer,
          E-Mail-Adresse, gewünschte Leistung, Auszugs- und Einzugsort, Wunschtermin
          sowie Ihre Nachricht.
        </p>
        <p>
          Wir verwenden diese Daten ausschließlich, um Ihre Anfrage zu beantworten und
          Ihnen ein Angebot zu erstellen. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b
          DSGVO (Anbahnung und Erfüllung eines Vertrags) sowie – bei allgemeinen
          Anfragen – unser berechtigtes Interesse an der Beantwortung Ihres Anliegens
          (Art. 6 Abs. 1 lit. f DSGVO). Die Angabe der Pflichtfelder ist erforderlich,
          damit wir Sie kontaktieren können; ohne diese Angaben können wir die Anfrage
          nicht bearbeiten.
        </p>
        {/* AVV: https://web3forms.com/dpa – gilt laut Ziffer „Acceptance" bereits mit
            der Nutzung, eine Unterschrift ist nicht erforderlich. Gegengezeichnetes
            Exemplar auf Anfrage über support@web3forms.com.
            Unterauftragsverarbeiter (Annex 3) bei Änderungen hier nachziehen. */}
        <p>
          Für den Versand des Formulars setzen wir den Dienst Web3Forms des Anbieters
          Web3Creative ein. Beim Absenden werden Ihre Eingaben an die Server des
          Anbieters übertragen und von dort per E-Mail an uns weitergeleitet.
          Rechtsgrundlage ist unser berechtigtes Interesse an einem zuverlässigen,
          spamgeschützten Formularversand (Art. 6 Abs. 1 lit. f DSGVO) sowie Art. 6
          Abs. 1 lit. b DSGVO. Mit dem Anbieter besteht ein Vertrag zur
          Auftragsverarbeitung nach Art. 28 DSGVO. Als Unterauftragsverarbeiter setzt
          der Anbieter unter anderem Amazon Web Services, Cloudflare und Hetzner ein.
        </p>
        <p>
          Der Anbieter hat seinen Sitz in Indien. Für Indien besteht kein
          Angemessenheitsbeschluss der EU-Kommission; die Übermittlung erfolgt daher
          auf Grundlage der Standardvertragsklauseln der EU-Kommission (Art. 46 Abs. 2
          lit. c DSGVO), die Bestandteil des Auftragsverarbeitungsvertrags sind. Wenn
          Sie eine Übermittlung in ein Drittland vermeiden möchten, erreichen Sie uns
          jederzeit auch telefonisch oder per E-Mail.
        </p>
        <p>
          Darüber hinaus geben wir Ihre Daten nicht an Dritte weiter. Wir löschen sie,
          sobald der Zweck entfällt – in der Regel nach Abschluss der Korrespondenz bzw. nach
          vollständiger Abwicklung des Auftrags. Gesetzliche Aufbewahrungsfristen,
          insbesondere handels- und steuerrechtliche Fristen von sechs bzw. zehn
          Jahren, bleiben unberührt.
        </p>
      </LegalSection>

      <LegalSection title="4. Kontakt per E-Mail oder Telefon">
        <p>
          Wenn Sie uns per E-Mail oder telefonisch kontaktieren, verarbeiten wir Ihre
          Angaben zur Bearbeitung Ihres Anliegens auf denselben Rechtsgrundlagen
          (Art. 6 Abs. 1 lit. b und f DSGVO). Bitte beachten Sie, dass die
          unverschlüsselte Übertragung per E-Mail Sicherheitslücken aufweisen kann.
        </p>
      </LegalSection>

      <LegalSection title="5. Cookies, Analyse und Schriftarten">
        <p>
          Diese Website setzt <strong className="text-cream">keine Cookies</strong> und
          verwendet keine Analyse-, Tracking- oder Werbedienste. Es findet keine
          Profilbildung und keine automatisierte Entscheidungsfindung statt. Social-
          Media-Plugins sind nicht eingebunden.
        </p>
        <p>
          Die verwendeten Schriftarten werden lokal von unserem Server geladen. Beim
          Besuch der Seite wird deshalb keine Verbindung zu Servern von Google oder
          anderen Anbietern aufgebaut, und es werden keine Daten dorthin übermittelt.
        </p>
      </LegalSection>

      <LegalSection title="6. Verschlüsselung">
        <p>
          Diese Website nutzt aus Sicherheitsgründen eine TLS-/SSL-Verschlüsselung. Eine
          verschlüsselte Verbindung erkennen Sie am Schlosssymbol in der Adressleiste
          Ihres Browsers und daran, dass die Adresse mit „https://“ beginnt. Dadurch
          können die Daten, die Sie an uns übermitteln, nicht von Dritten mitgelesen
          werden.
        </p>
      </LegalSection>

      <LegalSection title="7. Ihre Rechte">
        <p>Sie haben jederzeit das Recht,</p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>Auskunft über die zu Ihrer Person gespeicherten Daten zu erhalten (Art. 15 DSGVO),</li>
          <li>unrichtige Daten berichtigen zu lassen (Art. 16 DSGVO),</li>
          <li>die Löschung Ihrer Daten zu verlangen (Art. 17 DSGVO),</li>
          <li>die Einschränkung der Verarbeitung zu verlangen (Art. 18 DSGVO),</li>
          <li>Ihre Daten in einem übertragbaren Format zu erhalten (Art. 20 DSGVO),</li>
          <li>
            der Verarbeitung zu widersprechen, soweit sie auf einem berechtigten
            Interesse beruht (Art. 21 DSGVO), und
          </li>
          <li>eine erteilte Einwilligung jederzeit zu widerrufen (Art. 7 Abs. 3 DSGVO).</li>
        </ul>
        <p>
          Für alle diese Anliegen genügt eine Nachricht an{" "}
          <a href={`mailto:${site.email}`} className="text-gold hover:underline">
            {site.email}
          </a>
          .
        </p>
      </LegalSection>

      <LegalSection title="8. Beschwerderecht bei der Aufsichtsbehörde">
        <p>
          Sie haben das Recht, sich bei einer Datenschutz-Aufsichtsbehörde über die
          Verarbeitung Ihrer personenbezogenen Daten zu beschweren (Art. 77 DSGVO). Für
          uns zuständig ist:
        </p>
        <address className="not-italic">
          <p>Der Landesbeauftragte für den Datenschutz und die Informationsfreiheit</p>
          <p>Rheinland-Pfalz</p>
          <p className="mt-2">
            Hintere Bleiche 34
            <br />
            55116 Mainz
          </p>
          <p className="mt-2">
            <a
              href="https://www.datenschutz.rlp.de"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold hover:underline"
            >
              www.datenschutz.rlp.de
            </a>
          </p>
        </address>
      </LegalSection>

      <LegalSection title="9. Änderungen dieser Erklärung">
        <p>
          Wir passen diese Datenschutzerklärung an, wenn sich unsere Leistungen, die
          eingesetzte Technik oder die Rechtslage ändern. Es gilt jeweils die auf dieser
          Seite veröffentlichte Fassung.
        </p>
        <p className="text-faint">Stand: Juli 2026</p>
      </LegalSection>
    </LegalPage>
  );
}
