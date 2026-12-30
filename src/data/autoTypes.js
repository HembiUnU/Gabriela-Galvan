/**
 * Catálogos fijos del inventario. Sin imports con "@": este archivo también
 * lo usa la API (carpeta /api), que corre en el servidor de Vercel.
 */

/** Categorías del filtro. */
export const types = [
  { id: "suv", label: "SUV" },
  { id: "hatchback", label: "Hatchback" },
  { id: "sedan", label: "Sedán" },
  { id: "familiar", label: "Familiar y van" },
];

export const statusMeta = {
  disponible: { label: "Disponible", tone: "emerald" },
  apartado: { label: "Apartado", tone: "gold" },
  vendido: { label: "Vendido", tone: "navy" },
};

export const transmissions = ["Automática", "Manual"];
