/**
 * Capa fina sobre dataLayer / gtag. No falla si no hay tag instalado,
 * así el sitio funciona en local y en preview sin configuración.
 *
 * Eventos que importan para esta landing:
 *   cta_whatsapp      { source }        clic a WhatsApp desde cualquier punto
 *   view_development  { id }            abre la ficha de un desarrollo
 *   filter_zone       { zone }          usa el filtro del grid
 */
export function track(event, params = {}) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...params });
  if (import.meta.env.DEV) console.debug("[track]", event, params);
}
