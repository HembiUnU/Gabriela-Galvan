import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Expand } from "lucide-react";
import { Media } from "./Media";
import { Lightbox } from "./Lightbox";
import { cn } from "@/lib/cn";

/**
 * Carrusel de fotos de la ficha.
 *
 * Muestra una imagen a la vez y al hacer clic abre el visor a pantalla
 * completa en esa misma imagen. Mantiene el índice compartido con el visor,
 * así que al cerrarlo el carrusel se queda donde el usuario lo dejó.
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
  if (total === 0) return null;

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
          {images.map((img, i) => (
            <button
              key={img.src}
              type="button"
              // La imagen fuera de vista no debe ser alcanzable con tabulador
              tabIndex={i === index ? 0 : -1}
              aria-hidden={i !== index}
              onClick={() => {
                if (!dragged.current) setZoomed(true);
              }}
              className="relative h-full w-full shrink-0 cursor-zoom-in"
            >
              <Media
                src={img.src}
                alt={img.alt}
                className="h-full w-full"
                imgClassName="object-cover"
                priority={i === 0}
              />
              <span className="sr-only">Ampliar: {img.alt}</span>
            </button>
          ))}
        </div>

        {/* Contenido superpuesto: insignias, degradados. No intercepta el clic. */}
        {children}

        {total > 1 && (
          <>
            <button
              type="button"
              onClick={() => go(-1)}
              className="absolute left-3 top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-pill bg-navy-950/45 text-white backdrop-blur-sm transition-colors hocus:bg-navy-950/75"
            >
              <ChevronLeft className="size-5" />
              <span className="sr-only">Foto anterior</span>
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              className="absolute right-3 top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-pill bg-navy-950/45 text-white backdrop-blur-sm transition-colors hocus:bg-navy-950/75"
            >
              <ChevronRight className="size-5" />
              <span className="sr-only">Foto siguiente</span>
            </button>

            <div className="pointer-events-none absolute inset-x-0 bottom-3 flex items-center justify-center gap-1.5">
              {images.map((img, i) => (
                <span
                  key={img.src}
                  className={cn(
                    "h-1.5 rounded-pill bg-white transition-all duration-300",
                    i === index ? "w-5 opacity-100" : "w-1.5 opacity-50"
                  )}
                />
              ))}
            </div>
          </>
        )}

        {/* Pista visual de que la foto se puede ampliar */}
        <span className="pointer-events-none absolute right-3 top-3 flex items-center gap-1.5 rounded-pill bg-navy-950/45 px-2.5 py-1.5 text-xs font-semibold text-white backdrop-blur-sm">
          <Expand className="size-3.5" aria-hidden="true" />
          <span className="tnum">{total}</span>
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
