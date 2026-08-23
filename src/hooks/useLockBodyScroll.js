import { useEffect } from "react";

/**
 * Congela el scroll del documento mientras hay un drawer abierto y compensa
 * el ancho de la barra de scroll para que el layout no salte en desktop.
 */
export function useLockBodyScroll(locked) {
  useEffect(() => {
    if (!locked) return;
    const { body, documentElement } = document;
    const prevOverflow = body.style.overflow;
    const prevPadding = body.style.paddingRight;
    const gap = window.innerWidth - documentElement.clientWidth;

    body.style.overflow = "hidden";
    if (gap > 0) body.style.paddingRight = `${gap}px`;

    return () => {
      body.style.overflow = prevOverflow;
      body.style.paddingRight = prevPadding;
    };
  }, [locked]);
}
