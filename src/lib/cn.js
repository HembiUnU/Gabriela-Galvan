import { clsx } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

/**
 * tailwind-merge no conoce los tamaños de texto propios de theme.css y los
 * confunde con colores: en cn("text-display", "text-navy-900") se quedaba
 * solo con el color y el título caía a 16px. Aquí se los presentamos como
 * tamaños de fuente para que convivan con el color.
 */
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      "font-size": [{ text: ["hero", "display", "title", "lead", "eyebrow"] }],
    },
  },
});

/**
 * Une clases y resuelve conflictos de Tailwind.
 * cn("px-4", cond && "px-6") -> "px-6"
 */
export function cn(...inputs) {
  return twMerge(clsx(inputs));
}
