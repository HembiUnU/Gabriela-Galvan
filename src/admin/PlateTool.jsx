import { useEffect, useRef, useState } from "react";
import { Loader2, RotateCcw, X } from "lucide-react";
import { MAX_SIDE, canvasToBase64, drawScaled, loadImage, pixelate } from "./image";

/**
 * Tapar placas: se arrastra el dedo (o el mouse) sobre la placa y esa zona
 * se pixela. Se pueden marcar varias zonas antes de guardar.
 */
export function PlateTool({ src, onCancel, onApply }) {
  const canvasRef = useRef(null);
  const baseRef = useRef(null);
  const dragRef = useRef(null);
  const [rects, setRects] = useState([]);
  const [draft, setDraft] = useState(null);
  const [state, setState] = useState("loading"); // loading | ready | saving | error
  const [error, setError] = useState("");

  useEffect(() => {
    let alive = true;
    loadImage(src)
      .then((img) => {
        if (!alive) return;
        baseRef.current = drawScaled(img, MAX_SIDE);
        setState("ready");
      })
      .catch(() => {
        if (!alive) return;
        setError("No se pudo abrir esta foto para editarla.");
        setState("error");
      });
    return () => {
      alive = false;
    };
  }, [src]);

  useEffect(() => {
    const base = baseRef.current;
    const canvas = canvasRef.current;
    if (!base || !canvas || state === "loading") return;
    canvas.width = base.width;
    canvas.height = base.height;
    const ctx = canvas.getContext("2d");
    ctx.drawImage(base, 0, 0);
    const all = draft ? [...rects, draft] : rects;
    all.forEach((r) => pixelate(canvas, r));
    ctx.lineWidth = Math.max(3, base.width / 300);
    ctx.strokeStyle = "#f23b3b";
    all.forEach((r) => ctx.strokeRect(r.x, r.y, r.w, r.h));
  }, [rects, draft, state]);

  function point(e) {
    const canvas = canvasRef.current;
    const box = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - box.left) / box.width) * canvas.width,
      y: ((e.clientY - box.top) / box.height) * canvas.height,
    };
  }

  function onDown(e) {
    if (state !== "ready") return;
    e.currentTarget.setPointerCapture(e.pointerId);
    const p = point(e);
    dragRef.current = p;
    setDraft({ x: p.x, y: p.y, w: 0, h: 0 });
  }

  function onMove(e) {
    const start = dragRef.current;
    if (!start) return;
    const p = point(e);
    setDraft({ x: start.x, y: start.y, w: p.x - start.x, h: p.y - start.y });
  }

  function onUp() {
    if (!dragRef.current) return;
    dragRef.current = null;
    const d = draft;
    setDraft(null);
    if (d && Math.abs(d.w) > 8 && Math.abs(d.h) > 8) {
      const r = { x: Math.min(d.x, d.x + d.w), y: Math.min(d.y, d.y + d.h), w: Math.abs(d.w), h: Math.abs(d.h) };
      setRects((list) => [...list, r]);
    }
  }

  async function apply() {
    setState("saving");
    try {
      const out = document.createElement("canvas");
      out.width = baseRef.current.width;
      out.height = baseRef.current.height;
      out.getContext("2d").drawImage(baseRef.current, 0, 0);
      rects.forEach((r) => pixelate(out, r));
      await onApply(await canvasToBase64(out));
    } catch (e) {
      setError(
        e?.name === "SecurityError"
          ? "Esta foto no se puede editar aquí. Bórrala y vuelve a subirla para tapar la placa."
          : e?.message || "No se pudo guardar la foto."
      );
      setState("ready");
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-navy-950/95 text-white" role="dialog" aria-modal="true" aria-label="Tapar placa">
      <div className="flex items-center justify-between gap-3 px-4 py-3">
        <p className="text-sm text-navy-200">
          Arrastra el dedo sobre la placa para taparla. Puedes marcar varias zonas.
        </p>
        <button type="button" onClick={onCancel} className="rounded-full p-2 hover:bg-white/10" aria-label="Cerrar">
          <X className="size-5" />
        </button>
      </div>

      <div className="flex min-h-0 flex-1 items-center justify-center px-3">
        {state === "loading" && <Loader2 className="size-8 animate-spin text-navy-300" />}
        {state !== "loading" && baseRef.current && (
          <canvas
            ref={canvasRef}
            onPointerDown={onDown}
            onPointerMove={onMove}
            onPointerUp={onUp}
            onPointerCancel={onUp}
            className="max-h-full max-w-full cursor-crosshair touch-none rounded-lg"
          />
        )}
      </div>

      {error && <p className="px-4 pt-3 text-center text-sm text-gold-300">{error}</p>}

      <div className="flex items-center justify-between gap-3 px-4 py-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
        <button
          type="button"
          onClick={() => setRects((r) => r.slice(0, -1))}
          disabled={rects.length === 0 || state !== "ready"}
          className="flex items-center gap-2 rounded-pill px-4 py-2.5 text-sm font-semibold ring-1 ring-white/25 disabled:opacity-40"
        >
          <RotateCcw className="size-4" /> Deshacer
        </button>
        <button
          type="button"
          onClick={apply}
          disabled={rects.length === 0 || state !== "ready"}
          className="flex items-center gap-2 rounded-pill bg-gold-600 px-5 py-2.5 text-sm font-semibold text-white disabled:opacity-40"
        >
          {state === "saving" && <Loader2 className="size-4 animate-spin" />}
          Guardar foto
        </button>
      </div>
    </div>
  );
}
