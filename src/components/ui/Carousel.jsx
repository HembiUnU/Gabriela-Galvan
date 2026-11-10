import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, Play } from "lucide-react";
import { Media } from "./Media";
import { Lightbox } from "./Lightbox";
import { isVideo, countMedia } from "@/lib/media";
import { cn } from "@/lib/cn";

/**
 * Carrusel de la ficha.
 *
 * Acepta fotos y videos en el mismo arreglo; el tipo se deduce de la
 * extensión. El video NO se reproduce aquí: se muestra su primer fotograma
 * con un botón de reproducción, y el clic lo abre en el visor a pantalla
 * completa con controles. Reproducirlo dentro de una tarjeta de 400 px, con
 * el carrusel pudiendo avanzar encima, es peor experiencia y gasta datos.
 *
 * El track usa translateX en lugar de scroll-snap para que el índice sea la
 * única fuente de verdad: con snap habría dos estados que sincronizar.
 */
export function Carousel({ images = [], className, children }) {
  const [index, setIndex] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const pointerStart = useRef(null);
  const dragged = useRef(false);

  const total = images.length;

  /* Galería aún sin fotos: se conserva la composición con el degradado de
     marca en lugar de dejar un hueco. Sin src no hay petición ni 404. */
  if (total === 0) {
    return (
      <div className={cn("relative overflow-hidden", className)}>
        <Media src={undefined} alt="" className="h-full w-full" />
        {children}
      </div>
    );
  }

  const { photos, videos } = countMedia(images);
  const go = (delta) => setIndex((i) => (i + delta + total) % total);

  function onPointerDown(e) {
    pointerStart.current = { x: e.clientX, y: e.clientY };
    dragged.current = false;
  }
  function onPointerUp(e) {
    const start = pointerStart.current;
    pointerStart.current = null;
    if (!start) return;
    const dx = e.clientX - start.x;
    const dy = e.clientY - start.y;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) {
      dragged.current = true; // fue un swipe, no un clic: no abrir el visor
      go(dx < 0 ? 1 : -1);
    }
  }

  return (
    <>
      <div className={cn("group relative overflow-hidden bg-navy-100", className)}>
        <div
          className="flex h-full transition-transform duration-500 ease-out-soft"
          style={{ transform: `translateX(-${index * 100}%)` }}
          onPointerDown={onPointerDown}
          onPointerUp={onPointerUp}
        >
          {images.map((item, i) => {
            const video = isVideo(item.src);
            return (
              <button
                key={item.src}
                type="button"
                // Lo que está fuera de vista no debe alcanzarse con tabulador
                tabIndex={i === index ? 0 : -1}
                aria-hidden={i !== index}
                onClick={() => {
                  if (!dragged.current) setZoomed(true);
                }}
                className={cn(
                  "relative h-full w-full shrink-0",
                  video ? "cursor-pointer" : "cursor-zoom-in"
                )}
              >
                <Media
                  src={item.src}
                  alt={item.alt}
                  className="h-full w-full"
                  imgClassName={video ? "object-cover" : "object-cover"}
                  priority={i === 0}
                  video={video ? { poster: item.poster, muted: true } : undefined}
                />

                {/* Botón de reproducción sobre el primer fotograma */}
                {video && (
                  <span className="absolute inset-0 grid place-items-center bg-navy-950/25 transition-colors group-hover:bg-navy-950/35">
                    <span className="grid size-16 place-items-center rounded-pill bg-white/90 shadow-panel transition-transform duration-300 ease-out-soft group-hover:scale-105">
                      <Play className="size-7 translate-x-0.5 text-navy-900" fill="currentColor" />
                    </span>
                  </span>
                )}

                <span className="sr-only">
                  {video ? `Reproducir: ${item.alt}` : `Ampliar: ${item.alt}`}
                </span>
              </button>
            );
          })}
        </div>

        {/* Contenido superpuesto: insignias, degradados */}
        {children}

        {total > 1 && (
          <>
            <button
              type="button"
              onClick={() => go(-1)}
              className="absolute left-3 top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-pill bg-navy-950/45 text-white backdrop-blur-sm transition-colors hocus:bg-navy-950/75"
            >
              <ChevronLeft className="size-5" />
              <span className="sr-only">Anterior</span>
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              className="absolute right-3 top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-pill bg-navy-950/45 text-white backdrop-blur-sm transition-colors hocus:bg-navy-950/75"
            >
              <ChevronRight className="size-5" />
              <span className="sr-only">Siguiente</span>
            </button>

            <div className="pointer-events-none absolute inset-x-0 bottom-3 flex items-center justify-center gap-1.5">
              {images.map((item, i) => (
                <span
                  key={item.src}
                  className={cn(
                    "h-1.5 rounded-pill bg-white transition-all duration-300",
                    i === index ? "w-5 opacity-100" : "w-1.5 opacity-50"
                  )}
                />
              ))}
            </div>
          </>
        )}

        {/* Recuento: distingue fotos de video para que el video se note */}
        <span className="pointer-events-none absolute right-3 top-3 flex items-center gap-2 rounded-pill bg-navy-950/45 px-2.5 py-1.5 text-xs font-semibold text-white backdrop-blur-sm">
          <span className="flex items-center gap-1">
            <Expand className="size-3.5" aria-hidden="true" />
            <span className="tnum">{photos}</span>
          </span>
          {videos > 0 && (
            <span className="flex items-center gap-1 border-l border-white/25 pl-2">
              <Play className="size-3" fill="currentColor" aria-hidden="true" />
              <span className="tnum">{videos}</span>
            </span>
          )}
        </span>
      </div>

      {zoomed && (
        <Lightbox
          images={images}
          index={index}
          onChange={setIndex}
          onClose={() => setZoomed(false)}
        />
      )}
    </>
  );
}
