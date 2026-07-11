import Hero from "@/components/Hero";
import HorizontalScroll from "@/components/HorizontalScroll";
import ProcessAndFAQ from "@/components/ProcessAndFAQ";
import WhatsAppCTA from "@/components/WhatsAppCTA";
import ProductModal from "@/components/ProductModal";
import { ModalProvider } from "@/context/ModalContext";

export default function Home() {
  return (
    <ModalProvider>
      <main className="flex flex-col bg-kraft-dark">
        <Hero />
        <HorizontalScroll />
        <ProcessAndFAQ />
        <WhatsAppCTA />
      </main>
      <ProductModal />
    </ModalProvider>
  );
}
