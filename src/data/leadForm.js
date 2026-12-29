import { autos } from "@/data/autos";
import { formatMXN } from "@/lib/format";

/**
 * Opciones del formulario de contacto.
 * Todo es selección en lugar de texto libre: en móvil, cada campo abierto
 * que agregas cuesta envíos. Solo el nombre y el teléfono se escriben.
 */
export const autoOptions = [
  ...autos
    .filter((a) => a.status !== "vendido")
    .map((a) => ({ value: a.id, label: `${a.title} ${a.year} · ${formatMXN(a.price)}` })),
  { value: "no-se", label: "Todavía no decido / quiero recomendaciones" },
];

export const paymentOptions = [
  { value: "financiamiento", label: "Con financiamiento" },
  { value: "contado", label: "De contado" },
  { value: "no-se", label: "Todavía no lo sé" },
];

export const budgetOptions = [
  { value: "hasta-200", label: "Hasta $200,000" },
  { value: "200-300", label: "$200,000 – $300,000" },
  { value: "300-450", label: "$300,000 – $450,000" },
  { value: "mas-450", label: "Más de $450,000" },
  { value: "no-se", label: "Prefiero que lo revisemos juntos" },
];

export const scheduleOptions = [
  { value: "manana", label: "Mañana (9:00 – 13:00)" },
  { value: "tarde", label: "Tarde (13:00 – 17:00)" },
  { value: "noche", label: "Noche (17:00 – 20:00)" },
  { value: "cualquiera", label: "Cualquier horario" },
];

/** Busca la etiqueta legible para armar el mensaje de WhatsApp. */
export function labelOf(options, value) {
  return options.find((o) => o.value === value)?.label ?? value;
}
