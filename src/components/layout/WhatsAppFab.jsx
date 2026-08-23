import { useEffect, useState } from "react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { waLink, defaultMessage } from "@/lib/whatsapp";
import { track } from "@/lib/analytics";
import { cn } from "@/lib/cn";

/**
 * Botón flotante de WhatsApp.
 * Aparece tras salir del hero: mostrarlo desde el segundo cero compite con
 * el CTA principal y quema el recurso más valioso de la página.
 * En móvil se ancla sobre el área segura del gesto de inicio.
 */
export function WhatsAppFab({ showAfter = 600 }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > showAfter);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [showAfter]);

  return (
    <a
      href={waLink(defaultMessage)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => track("cta_whatsapp", { source: "fab" })}
      aria-label="Escribir por WhatsApp a Gabriela Galván"
      className={cn(
        "group fixed right-4 z-50 flex items-center gap-3 rounded-pill bg-action py-3.5 pl-4 pr-4",
        "text-white shadow-cta ring-1 ring-white/15 animate-pulse-ring",
        "transition-all duration-300 ease-out-soft hocus:bg-emerald-700 hocus:pr-5",
        "bottom-[calc(1rem+env(safe-area-inset-bottom))] sm:bottom-6 sm:right-6",
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-4 opacity-0"
      )}
    >
      <WhatsAppIcon className="size-6 shrink-0" />
      <span className="hidden text-sm font-semibold sm:inline">Escríbeme</span>
    </a>
  );
}
