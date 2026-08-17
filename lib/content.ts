/**
 * Zentrale Inhalte & Konfiguration für die FlexFix-Website.
 * Texte hier pflegen – die Komponenten sind rein präsentativ.
 */

export const site = {
  name: "FlexFix",
  /** Einzelunternehmen – kein GmbH-Zusatz zulässig. */
  legalName: "FlexFix Umzug & Montage",
  legalForm: "Einzelunternehmen",
  owner: "Merlen Alhayek",
  slogan: "Flexibel Umzug & Montage",
  description:
    "FlexFix ist Ihr Umzugs- & Montageservice im Siegerland: professionelle Privatumzüge, fachgerechte Möbel- & Küchenmontage und sichere Transporte in Siegen, Netphen, Kreuztal, Betzdorf, Olpe und Umgebung – transparent und zum garantierten Festpreis.",
  url: "https://www.flexfix.de",
  phoneDisplay: "0173 8533557",
  phoneHref: "tel:+491738533557",
  email: "flexflix2026@gmail.com",
  /**
   * Web3Forms-Zugangsschlüssel des Kontaktformulars.
   * Bewusst öffentlich: Der Schlüssel läuft im Browser und erlaubt
   * ausschließlich den Versand an die bei Web3Forms hinterlegte Adresse.
   */
  web3formsKey: "65a445b3-25c1-4ef7-8ee3-6af2371e0776",
  address: {
    street: "Kölner Straße 46",
    postalCode: "57555",
    city: "Mudersbach",
    region: "Rheinland-Pfalz",
    country: "DE",
  },
  areaServed: "Siegerland & Umgebung",
  openingHours: "Mo–Sa 07:00–20:00 Uhr",
} as const;

export type IconName =
  | "truck"
  | "tools"
  | "box"
  | "thumb"
  | "clock"
  | "phone"
  | "check"
  | "arrow"
  | "sparkle"
  | "route"
  | "headset"
  | "image"
  | "close";

/**
 * Galerie-Kategorien. Reihenfolge bestimmt die Reiter im Overlay.
 * Bilder liegen unter public/galerie/<id>/ – eingelesen in lib/gallery.ts.
 * Typ und Beschriftungen stehen hier, weil beide Seiten (Server & Client)
 * sie brauchen und diese Datei frei von Node-Abhängigkeiten ist.
 */
export type GalleryCategory = "umzug" | "montage";

export const galleryCategories: { id: GalleryCategory; label: string }[] = [
  { id: "umzug", label: "Umzüge" },
  { id: "montage", label: "Möbelmontage" },
];

/**
 * Anker je Reiter der Galerie. Die Leistungskarten verlinken darauf, der
 * Browser springt zum Reiter und die Galerie stellt ihn ein.
 * Steht hier, damit auch Server-Komponenten die Kennung bilden können.
 */
export const galleryTabId = (c: GalleryCategory) => `fertige-auftraege-${c}`;

/**
 * Absolute Anker (mit "/"), damit die Navigation auch auf Unterseiten funktioniert.
 * "Fertige Aufträge" trägt `needsGallery` und wird ausgeblendet, solange keine
 * Fotos hinterlegt sind – sonst zeigte der Punkt auf einen fehlenden Abschnitt.
 */
export const nav: {
  label: string;
  href: string;
  icon?: IconName;
  needsGallery?: boolean;
}[] = [
  { label: "Vorteile", href: "/#vorteile" },
  { label: "Leistungen", href: "/#leistungen" },
  { label: "Fertige Aufträge", href: "/#fertige-auftraege", needsGallery: true },
  { label: "Einsatzgebiete", href: "/#einsatzgebiete" },
  { label: "FAQ", href: "/#faq" },
];

/** Punkte, deren Ziel es auch wirklich gibt – für Kopf- und Fußzeile. */
export const visibleNav = (hasGallery: boolean) =>
  nav.filter((item) => !item.needsGallery || hasGallery);

/** Rechtliche Seiten (Footer). */
export const legalNav: { label: string; href: string }[] = [
  { label: "Impressum", href: "/impressum" },
  { label: "Datenschutz", href: "/datenschutz" },
];

/**
 * Einsatzgebiet für Umzug UND Montage: Siegerland & Umgebung.
 * Reihenfolge = Relevanz (Standort & Kerngebiet zuerst) – wird für Seitentexte,
 * Standort-Keywords und das LocalBusiness-Schema (areaServed) verwendet.
 */
export const areas = [
  "Siegen",
  "Mudersbach",
  "Kirchen (Sieg)",
  "Betzdorf",
  "Brachbach",
  "Niederfischbach",
  "Herdorf",
  "Daaden",
  "Wissen",
  "Netphen",
  "Kreuztal",
  "Hilchenbach",
  "Freudenberg",
  "Wilnsdorf",
  "Burbach",
  "Neunkirchen",
  "Bad Berleburg",
  "Bad Laasphe",
  "Erndtebrück",
  "Olpe",
  "Wenden",
  "Drolshagen",
  "Haiger",
  "Dillenburg",
] as const;

/** Feature-Chips im Hero */
export const heroFeatures: { label: string; icon: IconName }[] = [
  { label: "Profi Umzüge", icon: "truck" },
  { label: "Möbelmontage", icon: "tools" },
  { label: "Sicherer Transport", icon: "box" },
  { label: "Siegerland & Umgebung", icon: "route" },
  { label: "Festpreis Garantie", icon: "thumb" },
  { label: "Express Termin", icon: "clock" },
];

export const benefits: { title: string; text: string; icon: IconName }[] = [
  {
    title: "Garantierter Festpreis",
    text: "Sie erhalten vorab ein transparentes Angebot. Keine versteckten Kosten, keine bösen Überraschungen am Umzugstag.",
    icon: "thumb",
  },
  {
    title: "Zuhause im Siegerland",
    text: "Von Mudersbach aus in Siegen, Kirchen, Betzdorf, Netphen, Kreuztal und Olpe unterwegs – kurze Anfahrtswege bedeuten faire Preise und flexible Termine.",
    icon: "route",
  },
  {
    title: "Erfahrene Profis",
    text: "Geschulte Möbelpacker und Monteure packen mit an – sorgfältig, schnell und mit dem richtigen Equipment.",
    icon: "tools",
  },
  {
    title: "Express-Termine",
    text: "Kurzfristiger Umzug? Wir reagieren flexibel und finden auch bei knappen Fristen einen passenden Termin.",
    icon: "clock",
  },
  {
    title: "Umzug & Montage in einer Hand",
    text: "Transport, Möbelmontage und Auspackservice kommen aus einem Team – Sie brauchen nur einen Ansprechpartner.",
    icon: "sparkle",
  },
  {
    title: "Persönliche Beratung",
    text: "Ein fester Ansprechpartner begleitet Sie von der Planung bis zum letzten Karton.",
    icon: "headset",
  },
];

export const services: {
  title: string;
  text: string;
  icon: IconName;
  points: string[];
  /** Welche Bilder der "Fotos ansehen"-Link zeigt. Ohne Angabe: kein Link. */
  gallery?: GalleryCategory;
}[] = [
  {
    title: "Privatumzüge",
    text: "Vom Single-Apartment bis zum Familienhaus – wir organisieren Ihren kompletten Umzug im Siegerland und darüber hinaus.",
    icon: "truck",
    points: ["Möbel de- & remontieren", "Küchenaus- & -einbau", "Verpackungsmaterial inklusive"],
    gallery: "umzug",
  },
  {
    title: "Möbelmontage",
    text: "Fachgerechter Auf- und Abbau Ihrer Möbel im ganzen Siegerland – auch für Küchen und komplexe Schranksysteme, mit oder ohne Umzug.",
    icon: "tools",
    points: ["Küchenmontage", "Schrank- & Bettsysteme", "Herstellerübergreifend"],
    gallery: "montage",
  },
  {
    title: "Transporte",
    text: "Einzelstücke, Sperrgut oder komplette Ladungen – sicher verzurrt und pünktlich geliefert.",
    icon: "route",
    points: ["Sperrgut & Einzelstücke", "Termingerecht", "Regional & überregional"],
    gallery: "umzug",
  },
  {
    title: "Ein- & Auspackservice",
    text: "Auf Wunsch packen wir für Sie ein und aus – inklusive Entsorgung des Verpackungsmaterials.",
    icon: "sparkle",
    points: ["Einpacken", "Auspacken & einräumen", "Entsorgung"],
    gallery: "umzug",
  },
];

/** Kennzahlen-Kacheln (bewusst ohne Bewertungen – die sammeln wir noch). */
export const facts: { value: string; label: string }[] = [
  { value: "100+", label: "erfolgreiche Umzüge" },
  { value: "24 Std.", label: "Angebot & Rückmeldung" },
  { value: "Siegerland", label: "& Umgebung im Einsatz" },
  { value: "Festpreis", label: "ohne versteckte Kosten" },
];

export const faqs: { q: string; a: string }[] = [
  {
    q: "Wie erhalte ich ein verbindliches Angebot?",
    a: "Am schnellsten über unser Kontaktformular oder telefonisch. Für einen exakten Festpreis vereinbaren wir bei größeren Umzügen eine kostenlose Besichtigung – vor Ort im Siegerland oder per Video.",
  },
  {
    q: "Was kostet ein Umzug im Siegerland?",
    a: "Der Preis richtet sich nach Wohnungsgröße, Entfernung, Etage und den gewünschten Zusatzleistungen. Sie erhalten von uns immer ein individuelles Festpreis-Angebot – kostenlos, unverbindlich und in der Regel innerhalb von 24 Stunden.",
  },
  {
    q: "Sind im Festpreis wirklich alle Kosten enthalten?",
    a: "Der genannte Festpreis umfasst An- und Abfahrt, Personal, Fahrzeug und die vereinbarten Leistungen. Zusatzleistungen wie Ein-/Auspackservice weisen wir transparent separat aus.",
  },
  {
    q: "Übernehmt ihr auch die Möbelmontage?",
    a: "Selbstverständlich. Wir de- und remontieren Ihre Möbel fachgerecht – inklusive Küchen und komplexer Schranksysteme, herstellerübergreifend.",
  },
  {
    q: "Kann ich die Möbelmontage auch ohne Umzug buchen?",
    a: "Ja. Möbelaufbau, Küchenmontage und Schranksysteme buchen Sie auch einzeln – im gesamten Siegerland, im Kreis Altenkirchen und im Kreis Olpe. Sagen Sie uns einfach, was aufgebaut oder abgebaut werden soll.",
  },
  {
    q: "Wie kurzfristig ist ein Umzug möglich?",
    a: "Dank flexibler Kapazitäten bieten wir auch Express-Termine an. Melden Sie sich einfach – wir finden in der Regel schnell eine Lösung.",
  },
  {
    q: "In welchen Regionen seid ihr tätig?",
    a: "Umzug und Montage bieten wir im gesamten Siegerland und Umgebung an: von unserem Standort Mudersbach über Kirchen, Betzdorf, Herdorf und Wissen bis Siegen, Netphen, Kreuztal, Hilchenbach, Freudenberg, Wilnsdorf, Burbach und Neunkirchen, dazu Wittgenstein, der Kreis Olpe und das angrenzende Mittelhessen. Umzüge aus der Region heraus übernehmen wir auf Anfrage.",
  },
];
