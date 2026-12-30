import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, EyeOff, ImagePlus, Loader2, Star, Trash2 } from "lucide-react";
import { api } from "./api";
import { canvasToBase64, fileToCanvas } from "./image";
import { PlateTool } from "./PlateTool";
import { LIMITS } from "@/lib/autoSchema";

/**
 * Fotos de un auto. Cada foto se reduce y se sube en cuanto se elige; el
 * auto no cambia en la página hasta que se toca "Guardar".
 *
 * @param {string[]} photos
 * @param {(update: (prev: string[]) => string[]) => void} setPhotos
 */
export function PhotoManager({ photos, setPhotos, autoId }) {
  const inputRef = useRef(null);
  const [progress, setProgress] = useState(null); // { done, total }
  const [error, setError] = useState("");
  const [plateIndex, setPlateIndex] = useState(null);

  async function addFiles(fileList) {
    const files = [...fileList].filter((f) => f.type.startsWith("image/") || /\.(heic|heif)$/i.test(f.name));
    if (files.length === 0) return;
    const room = LIMITS.photos - photos.length;
    const batch = files.slice(0, Math.max(0, room));
    setError(files.length > batch.length ? `Máximo ${LIMITS.photos} fotos por auto.` : "");
    const failed = [];

    for (let i = 0; i < batch.length; i++) {
      setProgress({ done: i, total: batch.length });
      try {
        const canvas = await fileToCanvas(batch[i]);
        const { url } = await api.photo(autoId, await canvasToBase64(canvas));
        setPhotos((prev) => [...prev, url]);
      } catch (e) {
        failed.push(batch[i].name);
        if (e.status === 401) {
          setError(e.message);
          break;
        }
      }
    }
    setProgress(null);
    if (failed.length) setError(`No se pudieron subir: ${failed.join(", ")}. Intenta de nuevo.`);
  }

  function move(from, to) {
    setPhotos((prev) => {
      if (to < 0 || to >= prev.length) return prev;
      const next = [...prev];
      const [item] = next.splice(from, 1);
      next.splice(to, 0, item);
      return next;
    });
  }

  function remove(index) {
    if (!window.confirm("¿Quitar esta foto del auto?")) return;
    setPhotos((prev) => prev.filter((_, i) => i !== index));
  }

  async function applyPlate(base64) {
    const index = plateIndex;
    const { url } = await api.photo(autoId, base64);
    setPhotos((prev) => prev.map((p, i) => (i === index ? url : p)));
    setPlateIndex(null);
  }

  const busy = progress !== null;

  return (
    <div>
      <p className="text-sm text-ink-500">
        La primera foto es la portada. <strong className="text-navy-900">Antes de guardar, tapa las placas</strong> con
        el botón <EyeOff className="inline size-4 align-text-bottom" aria-label="Tapar placa" />.
      </p>

      {photos.length > 0 && (
        <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {photos.map((src, i) => (
            <li key={src} className="overflow-hidden rounded-xl bg-white ring-1 ring-navy-900/10">
              <div className="relative aspect-4/3 bg-navy-50">
                <img src={src} alt={`Foto ${i + 1}`} className="size-full object-cover" loading="lazy" />
                <span className="absolute left-2 top-2 rounded-pill bg-navy-950/70 px-2 py-0.5 text-xs font-semibold text-white">
                  {i === 0 ? "Portada" : i + 1}
                </span>
              </div>
              <div className="flex items-center justify-between gap-1 p-1.5">
                <IconButton label="Mover a la izquierda" onClick={() => move(i, i - 1)} disabled={i === 0 || busy}>
                  <ArrowLeft />
                </IconButton>
                {i !== 0 && (
                  <IconButton label="Usar como portada" onClick={() => move(i, 0)} disabled={busy}>
                    <Star />
                  </IconButton>
                )}
                <IconButton label="Tapar placa" onClick={() => setPlateIndex(i)} disabled={busy}>
                  <EyeOff />
                </IconButton>
                <IconButton label="Quitar foto" onClick={() => remove(i)} disabled={busy} danger>
                  <Trash2 />
                </IconButton>
                <IconButton
                  label="Mover a la derecha"
                  onClick={() => move(i, i + 1)}
                  disabled={i === photos.length - 1 || busy}
                >
                  <ArrowRight />
                </IconButton>
              </div>
            </li>
          ))}
        </ul>
      )}

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple
        hidden
        onChange={(e) => {
          addFiles(e.target.files);
          e.target.value = "";
        }}
      />
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        disabled={busy || photos.length >= LIMITS.photos}
        className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border-2 border-dashed border-navy-900/20 bg-white px-4 py-5 text-sm font-semibold text-navy-800 transition-colors hover:border-gold-500 hover:text-gold-700 disabled:opacity-60"
      >
        {busy ? (
          <>
            <Loader2 className="size-5 animate-spin" /> Subiendo {progress.done + 1} de {progress.total}…
          </>
        ) : (
          <>
            <ImagePlus className="size-5" /> Agregar fotos
          </>
        )}
      </button>
      {error && <p className="mt-2 text-sm font-medium text-gold-700">{error}</p>}

      {plateIndex !== null && photos[plateIndex] && (
        <PlateTool src={photos[plateIndex]} onCancel={() => setPlateIndex(null)} onApply={applyPlate} />
      )}
    </div>
  );
}

function IconButton({ label, children, danger, ...props }) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      className={
        "grid size-9 place-items-center rounded-lg transition-colors disabled:opacity-30 [&>svg]:size-4 " +
        (danger ? "text-gold-700 hover:bg-gold-50" : "text-navy-700 hover:bg-navy-50")
      }
      {...props}
    >
      {children}
    </button>
  );
}
