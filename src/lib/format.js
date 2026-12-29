const mxn = new Intl.NumberFormat("es-MX", {
  style: "currency",
  currency: "MXN",
  maximumFractionDigits: 0,
});

const num = new Intl.NumberFormat("es-MX");

/** $428,000 — sin decimales. Sin precio publicado, la UI pide el contacto. */
export function formatMXN(value) {
  if (value == null) return "Precio a consultar";
  return mxn.format(value);
}

/** 118,003 km. Sin dato devuelve null y la UI decide qué mostrar. */
export function formatKm(km) {
  if (km == null) return null;
  return `${num.format(km)} km`;
}

/** Enganche mínimo redondeado a miles hacia arriba: 20% de $428,000 -> $86,000. */
export function downPayment(price, pct) {
  if (price == null) return null;
  return Math.ceil((price * pct) / 1000) * 1000;
}
