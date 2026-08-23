import { useState } from "react";
import { Home } from "lucide-react";
import { cn } from "@/lib/cn";

/**
 * Imagen de propiedad con degradado de reserva.
 * Mientras no existan las fotos reales en /public/properties, la tarjeta
 * conserva su composición en lugar de romperse con el icono de imagen rota.
 */
export function Media({ src, alt, className, imgClassName, priority = false, children }) {
  const [state, setState] = useState(src ? "loading" : "error");

  return (
    <div className={cn("relative overflow-hidden bg-navy-100", className)}>
      {src && state !== "error" && (
        <img
          src={src}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          fetchPriority={priority ? "high" : "auto"}
          onLoad={() => setState("ready")}
          onError={() => setState("error")}
          className={cn(
            "size-full transition-opacity duration-500 ease-out-soft",
            state === "ready" ? "opacity-100" : "opacity-0",
            imgClassName
          )}
        />
      )}

      {state === "loading" && <div className="absolute inset-0 skeleton" aria-hidden="true" />}

      {state === "error" && (
        <div
          className="absolute inset-0 grid place-items-center bg-brand-gradient"
          aria-hidden="true"
        >
          <Home className="size-10 text-white/25" strokeWidth={1.25} />
        </div>
      )}

      {children}
    </div>
  );
}
