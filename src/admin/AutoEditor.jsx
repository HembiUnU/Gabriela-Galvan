import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, Loader2, Plus, X } from "lucide-react";
import { PhotoManager } from "./PhotoManager";
import { types, statusMeta, transmissions } from "@/data/autoTypes";
import { checkAuto, slugify, LIMITS } from "@/lib/autoSchema";

const blank = {
  id: "",
  brand: "",
  model: "",
  version: "",
  year: "",
  price: "",
  km: "",
  transmission: "Automática",
  type: "suv",
  passengers: "",
  engine: "",
  invoice: "",
  owners: "",
  highlights: [],
  blurb: "",
  status: "disponible",
  photos: [],
  cover: null,
};

const toDraft = (a) =>
  Object.fromEntries(
    Object.entries({ ...blank, ...a }).map(([k, v]) => [k, v === null && k !== "cover" ? "" : v])
  );

/** Carpeta temporal para las fotos de un auto nuevo, antes de tener nombre. */
const tempId = () => `nuevo-${Date.now().toString(36)}`;

export function AutoEditor({ auto, existingIds, onSave, onCancel }) {
  const isNew = !auto;
  const [draft, setDraft] = useState(() => toDraft(auto ?? { id: "" }));
  const [photoFolder] = useState(() => auto?.id || tempId());
  const [errors, setErrors] = useState([]);
  const [saving, setSaving] = useState(false);
  const initial = useMemo(() => JSON.stringify(toDraft(auto ?? { id: "" })), [auto]);
  const dirty = JSON.stringify(draft) !== initial;

  useEffect(() => {
    if (!dirty) return;
    const warn = (e) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const set = (key) => (e) => setDraft((d) => ({ ...d, [key]: e.target.value }));
  const setPhotos = (update) => setDraft((d) => ({ ...d, photos: update(d.photos) }));

  function setHighlight(i, value) {
    setDraft((d) => ({ ...d, highlights: d.highlights.map((h, j) => (j === i ? value : h)) }));
  }

  function cancel() {
    if (dirty && !window.confirm("Tienes cambios sin guardar. ¿Salir sin guardarlos?")) return;
    onCancel();
  }

  async function save(e) {
    e.preventDefault();
    let id = draft.id;
    if (isNew) {
      const base = slugify(`${draft.brand} ${draft.model} ${draft.version} ${draft.year}`) || "auto";
      id = base;
      for (let n = 2; existingIds.includes(id); n++) id = `${base}-${n}`;
    }
    const candidate = { ...draft, id };
    const { auto: clean, errors: found } = checkAuto(candidate);
    if (found.length) {
      setErrors(found);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    setErrors([]);
    setSaving(true);
    try {
      await onSave(clean);
    } catch (err) {
      setErrors(err.details?.flatMap((d) => d.messages) ?? [err.message]);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={save} className="pb-28" noValidate>
      <div className="sticky top-0 z-20 -mx-4 flex items-center gap-3 border-b border-navy-900/10 bg-surface-alt/95 px-4 py-3 backdrop-blur sm:-mx-6 sm:px-6">
        <button type="button" onClick={cancel} className="rounded-full p-2 hover:bg-navy-900/5" aria-label="Volver a la lista">
          <ArrowLeft className="size-5" />
        </button>
        <h1 className="font-display text-lg font-semibold text-navy-900">
          {isNew ? "Agregar auto" : `Editar ${[auto.brand, auto.model].join(" ")}`}
        </h1>
      </div>

      {errors.length > 0 && (
        <div className="mt-5 rounded-xl bg-gold-50 p-4 text-sm text-gold-800 ring-1 ring-gold-200" role="alert">
          <p className="font-semibold">Antes de guardar, revisa esto:</p>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            {errors.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
        </div>
      )}

      <Section title="Fotos">
        <PhotoManager photos={draft.photos} setPhotos={setPhotos} autoId={photoFolder} />
      </Section>

      <Section title="Datos principales">
        <div className="grid grid-cols-2 gap-4">
          <Input label="Marca" required value={draft.brand} onChange={set("brand")} placeholder="Toyota" />
          <Input label="Modelo" required value={draft.model} onChange={set("model")} placeholder="RAV4" />
          <Input label="Versión" value={draft.version} onChange={set("version")} placeholder="Limited" />
          <Input label="Año" required value={draft.year} onChange={set("year")} inputMode="numeric" placeholder="2020" />
          <Input
            label="Precio (MXN)"
            required
            value={draft.price}
            onChange={set("price")}
            inputMode="numeric"
            placeholder="318000"
            hint="Solo números, sin centavos."
          />
          <Input
            label="Kilometraje"
            value={draft.km}
            onChange={set("km")}
            inputMode="numeric"
            placeholder="45000"
            hint="Vacío = “Km a consultar”."
          />
          <Select label="Transmisión" required value={draft.transmission} onChange={set("transmission")}>
            {transmissions.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </Select>
          <Select label="Tipo" required value={draft.type} onChange={set("type")}>
            {types.map((t) => (
              <option key={t.id} value={t.id}>
                {t.label}
              </option>
            ))}
          </Select>
          <Select label="Estado" required value={draft.status} onChange={set("status")} className="col-span-2">
            {Object.entries(statusMeta).map(([id, s]) => (
              <option key={id} value={id}>
                {s.label}
              </option>
            ))}
          </Select>
        </div>
      </Section>

      <Section title="Detalles" note="Opcionales. Lo que quede vacío no se muestra en la página.">
        <div className="grid grid-cols-2 gap-4">
          <Input label="Pasajeros" value={draft.passengers} onChange={set("passengers")} inputMode="numeric" placeholder="7" />
          <Input label="Motor" value={draft.engine} onChange={set("engine")} placeholder="2.0 L, 4 cilindros" />
          <Input label="Factura" value={draft.invoice} onChange={set("invoice")} list="sug-factura" placeholder="Factura original" />
          <Input label="Dueños" value={draft.owners} onChange={set("owners")} list="sug-duenos" placeholder="Único dueño" />
        </div>
        <datalist id="sug-factura">
          <option value="Factura original" />
          <option value="Factura de seminuevos" />
          <option value="Factura de aseguradora" />
          <option value="Papeles en regla" />
        </datalist>
        <datalist id="sug-duenos">
          <option value="Único dueño" />
          <option value="2 dueños" />
          <option value="3 dueños" />
        </datalist>
      </Section>

      <Section title="Descripción" note="2 o 3 líneas, como se lo contarías a un cliente.">
        <textarea
          value={draft.blurb}
          onChange={set("blurb")}
          rows={4}
          maxLength={LIMITS.blurb}
          className="w-full rounded-xl border border-navy-900/15 bg-white px-3.5 py-3 text-base text-navy-900 focus:border-gold-500 focus:outline-none"
          placeholder="Una SUV cómoda y segura, lista para la ciudad y la carretera."
        />
        <p className="mt-1 text-right text-xs text-ink-400">
          {draft.blurb.length}/{LIMITS.blurb}
        </p>
      </Section>

      <Section title="Lo que destaca" note="Frases cortas. Las dos primeras salen en la tarjeta del auto.">
        <ul className="space-y-2">
          {draft.highlights.map((h, i) => (
            <li key={i} className="flex gap-2">
              <input
                value={h}
                onChange={(e) => setHighlight(i, e.target.value)}
                maxLength={80}
                className="min-w-0 flex-1 rounded-xl border border-navy-900/15 bg-white px-3.5 py-2.5 text-base text-navy-900 focus:border-gold-500 focus:outline-none"
                placeholder="Ej. Llantas nuevas"
                aria-label={`Punto ${i + 1}`}
              />
              <button
                type="button"
                onClick={() => setDraft((d) => ({ ...d, highlights: d.highlights.filter((_, j) => j !== i) }))}
                className="grid size-11 shrink-0 place-items-center rounded-xl text-navy-600 hover:bg-navy-900/5"
                aria-label={`Quitar punto ${i + 1}`}
              >
                <X className="size-4" />
              </button>
            </li>
          ))}
        </ul>
        {draft.highlights.length < LIMITS.highlights && (
          <button
            type="button"
            onClick={() => setDraft((d) => ({ ...d, highlights: [...d.highlights, ""] }))}
            className="mt-3 flex items-center gap-2 text-sm font-semibold text-gold-700"
          >
            <Plus className="size-4" /> Agregar punto
          </button>
        )}
      </Section>

      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-navy-900/10 bg-white/95 px-4 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur">
        <div className="mx-auto flex max-w-3xl gap-3">
          <button
            type="button"
            onClick={cancel}
            className="rounded-pill px-5 py-3 text-sm font-semibold text-navy-800 ring-1 ring-navy-900/15"
          >
            Cancelar
          </button>
          <button
            type="submit"
            disabled={saving}
            className="flex flex-1 items-center justify-center gap-2 rounded-pill bg-gold-600 px-5 py-3 text-sm font-semibold text-white shadow-gold hover:bg-gold-700 disabled:opacity-60"
          >
            {saving && <Loader2 className="size-4 animate-spin" />}
            {isNew ? "Guardar y publicar" : "Guardar cambios"}
          </button>
        </div>
      </div>
    </form>
  );
}

function Section({ title, note, children }) {
  return (
    <section className="mt-6 rounded-2xl bg-white p-4 shadow-card ring-1 ring-navy-900/5 sm:p-6">
      <h2 className="font-display text-base font-semibold text-navy-900">{title}</h2>
      {note && <p className="mt-1 text-sm text-ink-500">{note}</p>}
      <div className="mt-4">{children}</div>
    </section>
  );
}

const fieldClass =
  "mt-1.5 w-full rounded-xl border border-navy-900/15 bg-white px-3.5 py-2.5 text-base text-navy-900 focus:border-gold-500 focus:outline-none";

function Input({ label, required, hint, className = "", ...props }) {
  return (
    <label className={"block text-sm font-semibold text-navy-800 " + className}>
      {label}
      {required && <span className="text-gold-700"> *</span>}
      <input className={fieldClass} {...props} />
      {hint && <span className="mt-1 block text-xs font-normal text-ink-400">{hint}</span>}
    </label>
  );
}

function Select({ label, required, className = "", children, ...props }) {
  return (
    <label className={"block text-sm font-semibold text-navy-800 " + className}>
      {label}
      {required && <span className="text-gold-700"> *</span>}
      <select className={fieldClass} {...props}>
        {children}
      </select>
    </label>
  );
}
