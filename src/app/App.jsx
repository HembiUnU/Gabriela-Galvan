import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFab } from "@/components/layout/WhatsAppFab";
import { Hero } from "@/components/sections/Hero";
import { TrustBar } from "@/components/sections/TrustBar";
import { Residenciales } from "@/components/sections/Residenciales";
import { About } from "@/components/sections/About";
import { Process } from "@/components/sections/Process";
import { LeadForm } from "@/components/sections/LeadForm";

/**
 * Orden de secciones = recorrido de compra:
 * qué vendo -> por qué yo -> cómo funciona -> hablemos.
 *
 * <Testimonials /> queda fuera hasta que haya reseñas reales. El componente
 * y los datos siguen en el repo: cuando existan, se importa aquí y se pone
 * `published: true` en data/testimonials.js. Se monta entre Process y LeadForm.
 */
export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <TrustBar />
        <Residenciales />
        <About />
        <Process />
        <LeadForm />
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  );
}
