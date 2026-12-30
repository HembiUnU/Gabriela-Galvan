import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFab } from "@/components/layout/WhatsAppFab";
import { Hero } from "@/components/sections/Hero";
import { TrustBar } from "@/components/sections/TrustBar";
import { Inventario } from "@/components/sections/Inventario";
import { About } from "@/components/sections/About";
import { Process } from "@/components/sections/Process";
import { LeadForm } from "@/components/sections/LeadForm";
import { AutosProvider } from "@/context/AutosContext";

/**
 * Orden de secciones = recorrido de compra:
 * qué autos hay -> cómo se compran / financian -> quién te atiende -> hablemos.
 *
 * <Testimonials /> queda fuera hasta que haya reseñas reales. El componente
 * y los datos siguen en el repo: cuando existan, se importa aquí y se pone
 * `published: true` en data/testimonials.js. Se monta entre About y LeadForm.
 */
export default function App() {
  return (
    <AutosProvider>
      <Header />
      <main>
        <Hero />
        <TrustBar />
        <Inventario />
        <Process />
        <About />
        <LeadForm />
      </main>
      <Footer />
      <WhatsAppFab />
    </AutosProvider>
  );
}
