import { site } from "@/data/site";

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
  `Hola ${site.name}, vi tu página y quiero información sobre los departamentos en Av. Huayacán.`;

/** Construye la URL de WhatsApp con el mensaje precargado. */
export function waLink(message = defaultMessage) {
  return `https://wa.me/${toWaDigits()}?text=${encodeURIComponent(message)}`;
}

/**
 * Mensaje específico del inmueble. Describe la unidad en lugar de nombrarla:
 * sin autorización de marca no se publica el nombre comercial, y aun así el
 * mensaje llega lo bastante concreto para que Gabriela sepa de qué se habla.
 * No cita precio a propósito: la desarrolladora no publica lista.
 */
export function waPropertyLink(dev) {
  return waLink(
    `Hola ${site.name}, vi tu página y me interesan los departamentos de ${dev.bedrooms} recámaras ` +
      `en ${dev.area}. ¿Me compartes precios y disponibilidad, y qué crédito me conviene?`
  );
}

/**
 * Mensaje del selector de financiamiento.
 *
 * Cada esquema trae su propia frase en `waAsk` (data/credits.js) porque no
 * todos son crédito: quien paga de contado no pide prestado, y un mensaje
 * que le hable de préstamos delata que está armado con plantilla.
 */
export function waCreditLink(credit) {
  const ask =
    credit?.waAsk ??
    `quiero asesoría para comprar con ${credit?.label ?? "este esquema"}.`;
  return waLink(`Hola ${site.name}, vi tu página y ${ask}`);
}
