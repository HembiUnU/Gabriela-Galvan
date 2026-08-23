/**
 * Opciones del formulario de contacto.
 * Todo es selección en lugar de texto libre: en móvil, cada campo abierto
 * que agregas cuesta envíos. Solo el nombre y el teléfono se escriben.
 */
export const creditOptions = [
  { value: "infonavit", label: "Infonavit / Cofinavit" },
  { value: "fovissste", label: "Fovissste" },
  { value: "bancario", label: "Crédito bancario" },
  { value: "propios", label: "Recursos propios / contado" },
  { value: "no-se", label: "Todavía no lo sé" },
];

export const budgetOptions = [
  { value: "hasta-1.5", label: "Hasta $1.5 mdp" },
  { value: "1.5-2", label: "$1.5 – $2 mdp" },
  { value: "2-3", label: "$2 – $3 mdp" },
  { value: "mas-3", label: "Más de $3 mdp" },
  { value: "no-se", label: "Prefiero que lo revisemos juntos" },
];

export const scheduleOptions = [
  { value: "manana", label: "Mañana (9:00 – 13:00)" },
  { value: "tarde", label: "Tarde (13:00 – 18:00)" },
  { value: "noche", label: "Noche (18:00 – 20:00)" },
  { value: "cualquiera", label: "Cualquier horario" },
];

/** Busca la etiqueta legible para armar el mensaje de WhatsApp. */
export function labelOf(options, value) {
  return options.find((o) => o.value === value)?.label ?? value;
}
