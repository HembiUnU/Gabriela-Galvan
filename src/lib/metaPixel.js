import { site } from "@/data/site";

/**
 * Pixel de Meta (Facebook) cargado desde JS en lugar de pegarlo en
 * index.html: así el ID vive en data/site.js junto al resto de datos de
 * marca, y en desarrollo no se carga para no ensuciar las estadísticas de
 * la campaña con visitas propias. Para probarlo en local usa
 * `npm run build && npm run preview`.
 *
 * Solo se envían eventos de navegación y parámetros sin datos personales:
 * nunca nombre ni número de WhatsApp (el aviso de privacidad lo promete).
 */

const PIXEL_ID = site.metaPixelId;
const enabled =
  typeof window !== "undefined" &&
  !import.meta.env.DEV &&
  /^\d{15,16}$/.test(PIXEL_ID ?? "");

/** Código base oficial de Meta, reescrito legible. Crea `fbq` con cola. */
function loadBaseCode() {
  if (window.fbq) return;
  const fbq = function (...args) {
    if (fbq.callMethod) fbq.callMethod(...args);
    else fbq.queue.push(args);
  };
  window.fbq = fbq;
  if (!window._fbq) window._fbq = fbq;
  fbq.push = fbq;
  fbq.loaded = true;
  fbq.version = "2.0";
  fbq.queue = [];

  const script = document.createElement("script");
  script.async = true;
  script.src = "https://connect.facebook.net/en_US/fbevents.js";
  document.head.appendChild(script);
}

export function initMetaPixel() {
  if (!enabled) return;
  loadBaseCode();
  /* Sin configuración automática: Meta no adivina eventos leyendo botones;
     solo cuentan los que mandamos a mano abajo, sin duplicados. */
  window.fbq("set", "autoConfig", false, PIXEL_ID);
  window.fbq("init", PIXEL_ID);
  window.fbq("track", "PageView");
}

/**
 * Traduce los eventos propios del sitio a eventos estándar de Meta.
 * Los que no están aquí (filtros, pestañas de crédito) no se mandan:
 * a la campaña solo le sirven los que indican interés real.
 */
const map = {
  cta_whatsapp: (p) => [
    "Contact",
    { content_name: p.source, content_ids: p.auto ? [p.auto] : undefined },
  ],
  lead_submit: (p) => [
    "Lead",
    { content_category: p.pago, content_ids: p.auto && p.auto !== "no-se" ? [p.auto] : undefined },
  ],
  view_auto: (p) => [
    "ViewContent",
    {
      content_ids: [p.auto],
      content_type: "vehicle",
      content_category: p.type,
      value: p.price,
      currency: p.price != null ? "MXN" : undefined,
    },
  ],
};

export function metaTrack(event, params = {}) {
  if (!enabled || !window.fbq || !map[event]) return;
  const [name, data] = map[event](params);
  // Quita los undefined: Meta los muestra como parámetros vacíos.
  const clean = Object.fromEntries(Object.entries(data).filter(([, v]) => v != null));
  window.fbq("track", name, clean);
}
