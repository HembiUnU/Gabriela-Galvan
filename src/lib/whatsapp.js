import { site } from "@/data/site";
import { formatMXN } from "@/lib/format";

/**
 * wa.me exige el número en formato internacional sin '+', espacios ni guiones.
 * Guardamos el número legible en site.js y lo normalizamos aquí, así el día
 * que cambie basta editar un solo campo.
 */
export function toWaDigits(raw = site.whatsapp) {
  const digits = String(raw).replace(/\D/g, "");
  // Números mexicanos capturados sin lada país: se antepone 52.
  return digits.length === 10 ? `52${digits}` : digits;
}

/** Formato de lectura: +52 998 000 0000 */
export function formatPhone(raw = site.whatsapp) {
  const d = toWaDigits(raw);
  const country = d.slice(0, 2);
  const rest = d.slice(2);
  if (rest.length !== 10) return raw;
  return `+${country} ${rest.slice(0, 3)} ${rest.slice(3, 6)} ${rest.slice(6)}`;
}

export const defaultMessage =
  `Hola ${site.name}, vi tu página y quiero información sobre los autos seminuevos que tienes en ${site.employer}.`;

/** Construye la URL de WhatsApp con el mensaje precargado. */
export function waLink(message = defaultMessage) {
  return `https://wa.me/${toWaDigits()}?text=${encodeURIComponent(message)}`;
}

/**
 * Mensaje de un auto concreto.
 *
 * Nombrar auto, año y precio sube la tasa de respuesta: Gabriela abre el
 * chat sabiendo exactamente por cuál le preguntan, sin tener que averiguarlo.
 */
export function waAutoLink(auto, intent = "info") {
  const nombre = `*${auto.title} ${auto.year}*`;
  const precio = auto.price != null ? ` de ${formatMXN(auto.price)}` : "";
  const asks = {
    info: "¿Sigue disponible? Me gustaría más información.",
    prueba: "¿Me ayudas a agendar una prueba de manejo?",
    credito: "Quiero saber cuánto quedaría de enganche y mensualidad con financiamiento.",
  };
  return waLink(
    `Hola ${site.name}, vi en tu página el ${nombre}${precio}. ${asks[intent] ?? asks.info}`
  );
}

/**
 * Mensaje del selector de financiamiento.
 * Cada esquema trae su propia frase en `waAsk` (data/credits.js) porque no
 * todos son crédito: quien paga de contado no pide prestado.
 */
export function waCreditLink(credit) {
  const ask =
    credit?.waAsk ??
    `quiero asesoría para comprar con ${credit?.label ?? "este esquema"}.`;
  return waLink(`Hola ${site.name}, vi tu página y ${ask}`);
}
