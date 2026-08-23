import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { useLockBodyScroll } from "@/hooks/useLockBodyScroll";
import { cn } from "@/lib/cn";

const FOCUSABLE =
  'a[href],button:not([disabled]),input,select,textarea,[tabindex]:not([tabindex="-1"])';

/**
 * Panel lateral en desktop, hoja inferior en móvil.
 * Se prefiere sobre una página de detalle: mantiene el scroll del grid y
 * evita una recarga que rompería la intención de compra.
 */
export function Drawer({ open, onClose, labelledBy, children }) {
  const panelRef = useRef(null);
  const restoreRef = useRef(null);

  useLockBodyScroll(open);

  useEffect(() => {
    if (!open) return;
    restoreRef.current = document.activeElement;
    panelRef.current?.focus();

    function onKeyDown(e) {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key !== "Tab") return;

      // Trampa de foco: el drawer es modal, el tabulador no debe escapar.
      const nodes = panelRef.current?.querySelectorAll(FOCUSABLE);
      if (!nodes?.length) return;
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      restoreRef.current?.focus?.();
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-70">
      <button
        type="button"
        aria-label="Cerrar detalle"
        onClick={onClose}
        className="absolute inset-0 animate-fade-in bg-navy-950/70 backdrop-blur-[2px]"
      />

      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelledBy}
        tabIndex={-1}
        className={cn(
          "absolute inset-x-0 bottom-0 max-h-[92dvh] overflow-y-auto rounded-t-panel bg-white shadow-panel outline-none",
          "sm:inset-y-0 sm:right-0 sm:left-auto sm:max-h-none sm:w-[min(34rem,100%)] sm:rounded-none sm:rounded-l-panel",
          "animate-fade-up sm:animate-fade-in"
        )}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 z-10 grid size-10 place-items-center rounded-pill bg-navy-950/45 text-white backdrop-blur-sm transition-colors hocus:bg-navy-950/75"
        >
          <X className="size-5" />
          <span className="sr-only">Cerrar</span>
        </button>
        {children}
      </div>
    </div>
  );
}
