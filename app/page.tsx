import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Facts } from "@/components/Facts";
import { Benefits } from "@/components/Benefits";
import { Services } from "@/components/Services";
import { Gallery } from "@/components/Gallery";
import { Areas } from "@/components/Areas";
import { Faq } from "@/components/Faq";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { getGallery, hasGalleryImages } from "@/lib/gallery";
import { faqJsonLd, jsonLdScript } from "@/lib/seo";

export default function Home() {
  const hasGallery = hasGalleryImages(getGallery());

  return (
    <>
      <Header hasGallery={hasGallery} />
      <main id="main">
        <Hero />
        <Facts />
        <Benefits />
        <Services />
        <Gallery />
        <Areas />
        <Faq />
        <ContactSection />
      </main>
      <Footer />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLdScript(faqJsonLd)}
      />
    </>
  );
}
