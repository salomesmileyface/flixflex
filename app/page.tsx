import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Facts } from "@/components/Facts";
import { Benefits } from "@/components/Benefits";
import { Services } from "@/components/Services";
import { Areas } from "@/components/Areas";
import { Faq } from "@/components/Faq";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { faqJsonLd, jsonLdScript } from "@/lib/seo";

export default function Home() {
  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <Facts />
        <Benefits />
        <Services />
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
