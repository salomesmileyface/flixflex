import { areas, faqs, services, site } from "./content";

/** Sicheres Einbetten von JSON-LD (verhindert XSS über </script>-Sequenzen). */
export function jsonLdScript(data: unknown) {
  return {
    __html: JSON.stringify(data).replace(/</g, "\\u003c"),
  };
}

/** Einsatzgebiet als Schema-Objekte – gilt für Umzug UND Montage. */
const areaServed = [
  { "@type": "AdministrativeArea", name: "Siegerland" },
  { "@type": "AdministrativeArea", name: "Kreis Altenkirchen" },
  { "@type": "AdministrativeArea", name: "Kreis Siegen-Wittgenstein" },
  { "@type": "AdministrativeArea", name: "Kreis Olpe" },
  ...areas.map((name) => ({ "@type": "City", name })),
];

const postalAddress = {
  "@type": "PostalAddress",
  streetAddress: site.address.street,
  postalCode: site.address.postalCode,
  addressLocality: site.address.city,
  addressRegion: site.address.region,
  addressCountry: site.address.country,
};

/** Lokales Umzugsunternehmen inkl. Einsatzgebiet & Leistungskatalog. */
export const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "MovingCompany",
  "@id": `${site.url}/#business`,
  name: site.legalName,
  alternateName: site.name,
  description: site.description,
  url: site.url,
  telephone: site.phoneHref.replace("tel:", ""),
  email: site.email,
  image: `${site.url}/opengraph-image`,
  logo: `${site.url}/logo.png`,
  priceRange: "€€",
  address: postalAddress,
  founder: { "@type": "Person", name: site.owner },
  areaServed,
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    opens: "07:00",
    closes: "20:00",
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Umzugs- & Montageleistungen im Siegerland",
    itemListElement: services.map((s) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: s.title,
        description: s.text,
        // Jede Leistung – auch die Montage – gilt im gesamten Einsatzgebiet.
        areaServed,
        provider: { "@id": `${site.url}/#business` },
      },
    })),
  },
};

/** WebSite-Entität. */
export const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${site.url}/#website`,
  name: site.name,
  url: site.url,
  inLanguage: "de-DE",
  publisher: { "@id": `${site.url}/#business` },
};

/** FAQ-Rich-Result. */
export const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};
