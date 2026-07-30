import type { Metadata, Viewport } from "next";
import { Inter, Montserrat } from "next/font/google";
import "./globals.css";
import { areas, site } from "@/lib/content";
import { jsonLdScript, localBusinessJsonLd, websiteJsonLd } from "@/lib/seo";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["700", "800", "900"],
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} – Umzug & Möbelmontage im Siegerland | Festpreis`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "Umzugsunternehmen Siegerland",
    "Umzugsfirma Siegen",
    "Möbelmontage Siegerland",
    "Küchenmontage Siegerland",
    "Möbelpacker Siegen",
    "Möbelaufbau Service",
    "Privatumzug",
    "Festpreis Umzug",
    "Transport Siegerland",
    "Ein- & Auspackservice",
    "Kreis Altenkirchen",
    "Kreis Siegen-Wittgenstein",
    "Kreis Olpe",
    // Standort-Keywords: Umzug UND Montage für jeden Ort im Einsatzgebiet
    ...areas.flatMap((a) => [`Umzug ${a}`, `Möbelmontage ${a}`]),
  ],
  authors: [{ name: site.owner }],
  creator: site.owner,
  publisher: site.legalName,
  category: "Umzugsservice",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "de_DE",
    url: site.url,
    siteName: site.name,
    title: `${site.name} – Umzug & Möbelmontage im Siegerland`,
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} – Umzug & Möbelmontage im Siegerland`,
    description: site.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  formatDetection: { telephone: true, email: true, address: true },
};

export const viewport: Viewport = {
  themeColor: "#0a0b0e",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="de"
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${montserrat.variable} h-full antialiased`}
    >
      <body className="min-h-full">
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={jsonLdScript(localBusinessJsonLd)}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={jsonLdScript(websiteJsonLd)}
        />
      </body>
    </html>
  );
}
