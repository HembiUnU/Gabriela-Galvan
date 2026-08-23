import { useCallback, useEffect, useRef } from "react";
import { X, ChevronLeft, ChevronRight, Play } from "lucide-react";
import { Media } from "./Media";
import { useLockBodyScroll } from "@/hooks/useLockBodyScroll";
import { isVideo } from "@/lib/media";

/**
 * Visor a pantalla completa.
 *
 * Se abre desde el carrusel de la ficha y da el control al usuario: flechas
 * laterales, teclado, deslizamiento táctil, miniaturas y contador. Va por
 * encima del drawer (z-80 contra z-70) porque se invoca desde dentro de él.
 *
 * Sobre un video se muestran los controles nativos y se intenta reproducir
 * al abrir. Al cambiar de elemento el <video> se desmonta —está indexado por
 * src—, así que la reproducción se detiene sola: no hay audio fantasma.
 */
export function Lightbox({ images, index, onClose, onChange }) {
  const panelRef = useRef(null);
  const restoreRef = useRef(null);
  const pointerStart = useRef(null);

  const total = images.length;
  const current = images[index];
  const video = isVideo(current.src);

  const go = useCallback(
    (delta) => onChange((index + delta + total) % total),
    [index, total, onChange]
  );

  useLockBodyScroll(true);

  useEffect(() => {
    restoreRef.current = document.activeElement;
    panelRef.current?.focus();

    function onKeyDown(e) {
      if (e.key === "Escape") return onClose();
      // Sobre un video las flechas son del reproductor (adelantar/retroceder)
      if (e.target instanceof HTMLVideoElement) return;
      if (e.key === "ArrowRight") {
        e.preventDefault();
        go(1);
      }
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        go(-1);
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      restoreRef.current?.focus?.();
    };
  }, [go, onClose]);

  /* Deslizamiento táctil: en móvil nadie busca las flechas, arrastra.
     Se desactiva sobre el video para no pelear con su barra de progreso. */
  function onPointerDown(e) {
    pointerStart.current = video ? null : { x: e.clientX, y: e.clientY };
  }
  function onPointerUp(e) {
    const start = pointerStart.current;
    pointerStart.current = null;
    if (!start) return;
    const dx = e.clientX - start.x;
    const dy = e.clientY - start.y;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) go(dx < 0 ? 1 : -1);
  }

  return (
    <div
      ref={panelRef}
      role="dialog"
      aria-modal="true"
      aria-label={`Galería, elemento ${index + 1} de ${total}`}
      tabIndex={-1}
      className="fixed inset-0 z-80 flex animate-fade-in flex-col bg-navy-950/95 outline-none backdrop-blur-sm"
    >
      <div className="flex shrink-0 items-center justify-between p-4">
        <p className="tnum rounded-pill bg-white/10 px-3 py-1.5 text-sm font-semibold text-white">
          {index + 1} / {total}
        </p>
        <button
          type="button"
          onClick={onClose}
          className="grid size-11 place-items-center rounded-pill text-white transition-colors hocus:bg-white/15"
        >
          <X className="size-6" />
          <span className="sr-only">Cerrar galería</span>
        </button>
      </div>

      <div
        className="relative flex min-h-0 flex-1 items-center justify-center px-2 pb-2 sm:px-16"
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
      >
        <figure className="flex h-full w-full flex-col items-center justify-center">
          <Media
            key={current.src}
            src={current.src}
            alt={current.alt}
            className="max-h-full w-full max-w-5xl bg-transparent"
            imgClassName="max-h-[75dvh] w-auto mx-auto object-contain"
            priority
            video={video ? { controls: true, autoPlay: true } : undefined}
          />
          <figcaption
            aria-live="polite"
            className="mt-4 px-4 text-center text-sm text-navy-200"
          >
            {current.alt}
          </figcaption>
        </figure>

        {total > 1 && (
          <>
            <button
              type="button"
              onClick={() => go(-1)}
              className="absolute left-2 top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-pill bg-white/10 text-white backdrop-blur-sm transition-colors hocus:bg-white/25 sm:left-4"
            >
              <ChevronLeft className="size-7" />
              <span className="sr-only">Elemento anterior</span>
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              className="absolute right-2 top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-pill bg-white/10 text-white backdrop-blur-sm transition-colors hocus:bg-white/25 sm:right-4"
            >
              <ChevronRight className="size-7" />
              <span className="sr-only">Elemento siguiente</span>
            </button>
          </>
        )}
      </div>

      {total > 1 && (
        <div className="shrink-0 overflow-x-auto px-4 pb-[calc(1rem+env(safe-area-inset-bottom))]">
          <ul className="mx-auto flex w-max gap-2">
            {images.map((item, i) => (
              <li key={item.src}>
                <button
                  type="button"
                  onClick={() => onChange(i)}
                  aria-current={i === index}
                  className={`relative block overflow-hidden rounded-md ring-2 transition-opacity ${
                    i === index
                      ? "opacity-100 ring-gold-400"
                      : "opacity-50 ring-transparent hocus:opacity-90"
                  }`}
                >
                  <Media
                    src={item.src}
                    alt=""
                    className="size-14 sm:size-16"
                    imgClassName="object-cover"
                    video={isVideo(item.src) ? { muted: true } : undefined}
                  />
                  {isVideo(item.src) && (
                    <span className="absolute inset-0 grid place-items-center bg-navy-950/40">
                      <Play className="size-5 text-white" fill="currentColor" />
                    </span>
                  )}
                  <span className="sr-only">Ver elemento {i + 1}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
