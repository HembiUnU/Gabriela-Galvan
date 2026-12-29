import { useEffect, useRef, useState } from "react";
import { CarFront, VideoOff } from "lucide-react";
import { isVideo } from "@/lib/media";
import { cn } from "@/lib/cn";

/**
 * Imagen o video con degradado de reserva.
 *
 * El tipo se decide por la extensión del archivo: un `.mp4` dentro de un
 * <img> nunca carga y cae al estado de error, que es exactamente lo que
 * pasaba antes de añadir esta rama.
 *
 * @param {Object}  props
 * @param {string}  props.src
 * @param {string}  props.alt        también sirve de aria-label en video
 * @param {boolean} props.priority   carga ansiosa (portadas, visor)
 * @param {Object}  props.video      opciones de reproducción
 * @param {boolean} props.video.controls
 * @param {boolean} props.video.autoPlay
 * @param {boolean} props.video.muted
 * @param {boolean} props.video.loop
 * @param {string}  props.video.poster
 */
export function Media({
  src,
  alt,
  className,
  imgClassName,
  priority = false,
  video,
  children,
}) {
  const [state, setState] = useState(src ? "loading" : "error");
  const videoRef = useRef(null);
  const playing = isVideo(src);

  /* El visor se abre desde un clic del usuario, así que el navegador suele
     permitir la reproducción. Si la bloquea, quedan los controles a la vista. */
  useEffect(() => {
    if (!playing || !video?.autoPlay) return;
    videoRef.current?.play().catch(() => {});
  }, [playing, video?.autoPlay, src]);

  return (
    <div className={cn("relative overflow-hidden bg-navy-100", className)}>
      {src && state !== "error" && playing && (
        <video
          ref={videoRef}
          src={src}
          aria-label={alt}
          poster={video?.poster}
          controls={video?.controls}
          muted={video?.muted}
          loop={video?.loop}
          playsInline
          // metadata basta para pintar el primer fotograma sin bajar 10 MB
          preload={priority ? "auto" : "metadata"}
          onLoadedMetadata={() => setState("ready")}
          onError={() => setState("error")}
          className={cn(
            "size-full transition-opacity duration-500 ease-out-soft",
            state === "ready" ? "opacity-100" : "opacity-0",
            imgClassName
          )}
        />
      )}

      {src && state !== "error" && !playing && (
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
          {playing ? (
            <VideoOff className="size-10 text-white/25" strokeWidth={1.25} />
          ) : (
            <CarFront className="size-10 text-white/25" strokeWidth={1.25} />
          )}
        </div>
      )}

      {children}
    </div>
  );
}
