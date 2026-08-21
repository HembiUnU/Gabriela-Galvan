import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Une clases y resuelve conflictos de Tailwind.
 * cn("px-4", cond && "px-6") -> "px-6"
 */
export function cn(...inputs) {
  return twMerge(clsx(inputs));
}
