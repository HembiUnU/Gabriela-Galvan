import { useMemo, useState } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { AutoCard } from "./AutoCard";
import { AutoDrawer } from "./AutoDrawer";
import { activeTypesOf } from "@/data/autos";
import { useAutos } from "@/context/AutosContext";
import { track } from "@/lib/analytics";
import { cn } from "@/lib/cn";

const sorts = [
  { id: "recomendados", label: "Recomendados" },
  { id: "precio-asc", label: "Precio: menor a mayor" },
  { id: "precio-desc", label: "Precio: mayor a menor" },
  { id: "anio-desc", label: "Año: más nuevos" },
];

export function Inventario() {
  const { status, autos } = useAutos();
  const [type, setType] = useState("todos");
  const [sort, setSort] = useState("recomendados");
  const [selected, setSelected] = useState(null);

  const visible = useMemo(() => {
    const list = type === "todos" ? autos : autos.filter((a) => a.type === type);
    const by = {
      "precio-asc": (a, b) => a.price - b.price,
      "precio-desc": (a, b) => b.price - a.price,
      "anio-desc": (a, b) => b.year - a.year || a.price - b.price,
    }[sort];
    return by ? [...list].sort(by) : list;
  }, [autos, type, sort]);

  function open(auto) {
    setSelected(auto);
    track("view_auto", { auto: auto.id, type: auto.type, price: auto.price });
  }

  function pickType(t) {
    setType(t);
    track("filter_type", { type: t });
  }

  const chips = [{ id: "todos", label: `Todos (${autos.length})` }, ...activeTypesOf(autos)];

  return (
    <section id="autos" className="section bg-surface">
      <div className="shell">
        <SectionHeading
          eyebrow="Inventario"
          title="Autos disponibles"
          lead="Seminuevos con precio fijo, listos para contado o financiamiento. Toca un auto para ver todas sus fotos y detalles."
        />

        <Reveal className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar por tipo">
            {chips.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => pickType(c.id)}
                aria-pressed={type === c.id}
                className={cn(
                  "rounded-pill px-4 py-2 text-sm font-semibold transition-colors duration-200",
                  type === c.id
                    ? "bg-navy-900 text-white"
                    : "bg-navy-50 text-navy-700 ring-1 ring-navy-900/8 hocus:bg-navy-100"
                )}
              >
                {c.label}
              </button>
            ))}
          </div>

          <label className="flex shrink-0 items-center gap-2 text-sm text-ink-500">
            Ordenar
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="rounded-pill border border-navy-900/15 bg-white py-2 pl-3.5 pr-8 text-sm font-semibold text-navy-900"
            >
              {sorts.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.label}
                </option>
              ))}
            </select>
          </label>
        </Reveal>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-3" aria-busy={status !== "ready"}>
          {status !== "ready" &&
            [0, 1, 2].map((i) => (
              <div key={i} className="overflow-hidden rounded-card bg-white shadow-card" aria-hidden="true">
                <div className="aspect-4/3 animate-pulse bg-navy-50" />
                <div className="space-y-3 p-6">
                  <div className="h-5 w-2/3 animate-pulse rounded bg-navy-50" />
                  <div className="h-4 w-1/2 animate-pulse rounded bg-navy-50" />
                </div>
              </div>
            ))}
          {visible.map((auto, i) => (
            <Reveal key={auto.id} delay={Math.min(i % 3, 2) * 90} className="h-full">
              <AutoCard auto={auto} onOpen={open} />
            </Reveal>
          ))}
        </div>

        {status === "ready" && visible.length === 0 && (
          <p className="mt-12 rounded-card bg-surface-alt p-8 text-center text-ink-500">
            Ahora mismo no tengo autos de este tipo. Escríbeme y te aviso en cuanto llegue uno.
          </p>
        )}
      </div>

      <AutoDrawer auto={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
