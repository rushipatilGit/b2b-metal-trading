import { useCallback, useEffect, useState } from "react";
import { scrollToHash, scrollToHashFromUrl } from "./utils/scrollTo";
import { services } from "./data/siteData";
import type { ServiceId } from "./types";
import { SiteHeader } from "./components/SiteHeader";
import { Services } from "./components/Services";
import { About } from "./components/About";
import { Stats } from "./components/Stats";
import { HowWeAre } from "./components/HowWeAre";
import { Team } from "./components/Team";
import { Clients } from "./components/Clients";
import { ContactSection } from "./components/ContactSection";
import { Footer } from "./components/Footer";
import { ServiceModal } from "./components/ServiceModal";
import { InquiryModal } from "./components/InquiryModal";

export default function App() {
  const [activeServiceId, setActiveServiceId] = useState<ServiceId | null>(null);
  const [highlightServiceId, setHighlightServiceId] = useState<ServiceId | null>(null);
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [inquiryProduct, setInquiryProduct] = useState<string | undefined>(undefined);

  const openService = useCallback((id: ServiceId) => {
    setActiveServiceId(id);
    setHighlightServiceId(id);
    window.setTimeout(() => setHighlightServiceId(null), 2500);
  }, []);

  const openInquiry = useCallback((product?: string) => {
    setInquiryProduct(product);
    setInquiryOpen(true);
    scrollToHash("#contact");
  }, []);

  const closeInquiry = useCallback(() => {
    setInquiryOpen(false);
    setInquiryProduct(undefined);
  }, []);

  const activeService = services.find((s) => s.id === activeServiceId) ?? null;

  useEffect(() => {
    const syncHash = () => {
      if (window.location.hash === "#contact") {
        setInquiryOpen(true);
      }
      scrollToHashFromUrl();
    };
    syncHash();
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, []);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <SiteHeader onOpenService={openService} onOpenInquiry={() => openInquiry()} />

      <main id="main">
        <Services onReadMore={openService} highlightId={highlightServiceId} />
        <About />
        <HowWeAre />
        <Stats />
        <Team />
        <Clients onOpenInquiry={() => openInquiry()} />
        <ContactSection />
      </main>

      <Footer />

      <ServiceModal
        service={activeService}
        onClose={() => setActiveServiceId(null)}
        onRequestQuote={(productId) => {
          setActiveServiceId(null);
          openInquiry(productId);
        }}
      />

      <InquiryModal
        isOpen={inquiryOpen}
        initialProduct={inquiryProduct}
        onClose={closeInquiry}
      />
    </>
  );
}