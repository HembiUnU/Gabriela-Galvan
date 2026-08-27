const mxn = new Intl.NumberFormat("es-MX", {
  style: "currency",
  currency: "MXN",
  maximumFractionDigits: 0,
});

/**
 * $2,450,000 — sin decimales: los centavos no existen en este ticket.
 * Cuando la desarrolladora no publica lista de precios, `value` llega null:
 * la UI pide el contacto en lugar de inventar una cifra.
 */
export function formatMXN(value) {
  if (value == null) return "Precio a consultar";
  return mxn.format(value);
}

/** Versión compacta para tarjetas estrechas: $2.45 mdp */
export function formatMXNShort(value) {
  if (value == null) return "A consultar";
  if (value >= 1_000_000) {
    const mdp = (value / 1_000_000).toFixed(2).replace(/\.00$/, "");
    return `$${mdp} mdp`;
  }
  return mxn.format(value);
}

export function formatArea(m2) {
  return `${new Intl.NumberFormat("es-MX").format(m2)} m²`;
}

/**
 * 2.5 -> "2.5" ; 3 -> "3" (evita "3.0" en baños).
 * Algunos campos admiten texto libre ("2 cajones en PB"): se devuelven tal
 * cual en lugar de reventar al intentar formatearlos como número.
 */
export function formatCount(n) {
  if (typeof n !== "number" || Number.isNaN(n)) return String(n ?? "");
  return Number.isInteger(n) ? String(n) : n.toFixed(1);
}
