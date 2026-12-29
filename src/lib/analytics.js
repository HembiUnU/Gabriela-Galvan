/**
 * Capa fina sobre dataLayer / gtag. No falla si no hay tag instalado,
 * así el sitio funciona en local y en preview sin configuración.
 *
 * Eventos que importan para esta landing:
 *   cta_whatsapp   { source, auto? }             clic a WhatsApp desde cualquier punto
 *   view_auto      { auto, type, price }         abre la ficha de un auto
 *   filter_type    { type }                      usa el filtro del inventario
 *   select_credit  { scheme }                    cambia de pestaña en financiamiento
 *   lead_submit    { auto, pago, presupuesto, horario }  envía el formulario
 *
 * Además de dataLayer, reenvía al Pixel de Meta los eventos que mapea
 * lib/metaPixel.js (Contact, Lead, ViewContent).
 */
import { metaTrack } from "@/lib/metaPixel";

export function track(event, params = {}) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...params });
  metaTrack(event, params);
  if (import.meta.env.DEV) console.debug("[track]", event, params);
}
