/**
 * Reglas de un auto del inventario.
 *
 * Lo usan el panel (para avisar antes de guardar) y la API (para no guardar
 * nunca algo roto, aunque alguien se salte el panel). Por eso no importa nada
 * con "@" ni toca el navegador.
 */
import { types, statusMeta, transmissions } from "../data/autoTypes.js";

export const LIMITS = { autos: 200, photos: 30, highlights: 8, blurb: 600 };

const TYPE_IDS = types.map((t) => t.id);
const STATUS_IDS = Object.keys(statusMeta);
const THIS_YEAR = new Date().getFullYear();

/** "Mazda 3 Hatchback GT 2018" -> "mazda-3-hatchback-gt-2018" */
export function slugify(text) {
  return String(text ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
}

/**
 * Fotos permitidas: las que ya vienen en el sitio (/autos/...), las de
 * Vercel Blob y, solo en desarrollo, las del almacén local.
 */
export function isAllowedPhotoUrl(url) {
  if (typeof url !== "string" || url.length > 500) return false;
  return (
    /^\/autos\/[a-z0-9-]+\/[\w.-]+\.(jpe?g|png|webp)$/i.test(url) ||
    /^https:\/\/[a-z0-9]+\.public\.blob\.vercel-storage\.com\/[\w./%-]+$/i.test(url) ||
    /^\/api\/local-blob\/[\w./-]+$/.test(url)
  );
}

function text(value, max) {
  if (value == null) return null;
  const s = String(value).replace(/\s+/g, " ").trim();
  return s ? s.slice(0, max) : null;
}

/** Acepta "318,000", "318000" o 318000. Vacío -> null. Inválido -> NaN. */
function int(value, min, max) {
  if (value == null || value === "") return null;
  const n = Number(String(value).replace(/[^\d.-]/g, ""));
  if (!Number.isFinite(n)) return NaN;
  const r = Math.round(n);
  return r >= min && r <= max ? r : NaN;
}

/**
 * Limpia un auto y devuelve los problemas en lenguaje sencillo.
 * @returns {{ auto: object, errors: string[] }}
 */
export function checkAuto(raw) {
  const errors = [];
  const r = raw && typeof raw === "object" ? raw : {};

  const auto = {
    id: text(r.id, 80),
    brand: text(r.brand, 40),
    model: text(r.model, 60),
    version: text(r.version, 60),
    year: int(r.year, 1980, THIS_YEAR + 2),
    price: int(r.price, 1000, 50_000_000),
    km: int(r.km, 0, 2_000_000),
    transmission: transmissions.includes(r.transmission) ? r.transmission : null,
    type: TYPE_IDS.includes(r.type) ? r.type : null,
    passengers: int(r.passengers, 1, 60),
    engine: text(r.engine, 60),
    invoice: text(r.invoice, 60),
    owners: text(r.owners, 60),
    highlights: (Array.isArray(r.highlights) ? r.highlights : [])
      .map((h) => text(h, 80))
      .filter(Boolean)
      .slice(0, LIMITS.highlights),
    blurb: text(r.blurb, LIMITS.blurb) ?? "",
    status: STATUS_IDS.includes(r.status) ? r.status : null,
    photos: (Array.isArray(r.photos) ? r.photos : []).filter(isAllowedPhotoUrl).slice(0, LIMITS.photos),
    cover: isAllowedPhotoUrl(r.cover) ? r.cover : null,
  };

  if (!auto.id || !/^[a-z0-9-]{3,80}$/.test(auto.id)) errors.push("Falta el identificador interno.");
  if (!auto.brand) errors.push("Escribe la marca.");
  if (!auto.model) errors.push("Escribe el modelo.");
  if (auto.year === null) errors.push("Escribe el año.");
  else if (Number.isNaN(auto.year)) errors.push(`El año debe estar entre 1980 y ${THIS_YEAR + 2}.`);
  if (auto.price === null) errors.push("Escribe el precio.");
  else if (Number.isNaN(auto.price)) errors.push("Revisa el precio: solo números, sin centavos.");
  if (Number.isNaN(auto.km)) errors.push("Revisa el kilometraje: solo números, o déjalo vacío.");
  if (Number.isNaN(auto.passengers)) errors.push("Revisa los pasajeros: un número del 1 al 60, o déjalo vacío.");
  if (!auto.transmission) errors.push("Elige la transmisión.");
  if (!auto.type) errors.push("Elige el tipo de auto.");
  if (!auto.status) errors.push("Elige el estado (disponible, apartado o vendido).");
  if (auto.photos.length === 0) errors.push("Sube al menos una foto.");

  /* `cover` es la portada recortada 800×600 de los autos originales. Solo vale
     mientras su primera foto siga siendo la 01.jpg de esa misma carpeta: si
     Gabriela cambia la primera foto, la portada pasa a ser esa foto. */
  const folder = (url) => url.replace(/[^/]+$/, "");
  const first = auto.photos[0];
  if (
    auto.cover &&
    !(auto.cover.startsWith("/autos/") && first && /\/01\.jpg$/.test(first) && folder(first) === folder(auto.cover))
  ) {
    auto.cover = null;
  }

  return { auto, errors };
}

/**
 * Revisa la lista completa.
 * @returns {{ autos: object[], errors: { index: number, title: string, messages: string[] }[] }}
 */
export function checkAutos(list) {
  if (!Array.isArray(list)) {
    return { autos: [], errors: [{ index: -1, title: "", messages: ["La lista de autos no llegó bien."] }] };
  }
  if (list.length > LIMITS.autos) {
    return {
      autos: [],
      errors: [{ index: -1, title: "", messages: [`Máximo ${LIMITS.autos} autos.`] }],
    };
  }
  const seen = new Set();
  const autos = [];
  const errors = [];
  list.forEach((raw, index) => {
    const { auto, errors: messages } = checkAuto(raw);
    if (auto.id && seen.has(auto.id)) messages.push("Hay dos autos con el mismo identificador.");
    seen.add(auto.id);
    if (messages.length) {
      const title = [auto.brand, auto.model, auto.year].filter(Boolean).join(" ") || `Auto ${index + 1}`;
      errors.push({ index, title, messages });
    }
    autos.push(auto);
  });
  return { autos, errors };
}
