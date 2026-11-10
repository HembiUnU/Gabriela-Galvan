import { useMemo, useState } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ResidencialBlock } from "./ResidencialBlock";
import { ModelDrawer } from "./ModelDrawer";
import { residenciales, zones, totalModels } from "@/data/residenciales";
import { track } from "@/lib/analytics";
import { cn } from "@/lib/cn";

export function Residenciales() {
  const [zone, setZone] = useState("Todas");
  /* Un solo estado con las dos piezas: la ficha necesita el modelo y el
     residencial al que pertenece para mostrar amenidades y ubicación. */
  const [selected, setSelected] = useState(null);

  const visible = useMemo(
    () =>
      zone === "Todas"
        ? residenciales
        : residenciales.filter((r) => r.zone === zone),
    [zone]
  );

  function openModel(residencial, model) {
    setSelected({ residencial, model });
    track("view_model", { residencial: residencial.id, model: model.id });
  }

  function pickZone(z) {
    setZone(z);
    track("filter_zone", { zone: z });
  }

  return (
    <section id="residenciales" className="section bg-surface">
      <div className="shell">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Dónde puedes comprar"
            title={
              residenciales.length === 1
                ? "El residencial que represento"
                : "Los residenciales que represento"
            }
            lead={
              totalModels === 1
                ? "Trabajo directamente con la desarrolladora, así que el precio que te doy es el de lista."
                : "Cada residencial tiene sus propios modelos. Las amenidades son del conjunto; lo que cambia entre modelos es la distribución."
            }
          />

          {/* Con una sola zona el filtro es ruido; aparece al crecer el catálogo */}
          {zones.length > 2 && (
            <Reveal className="shrink-0">
              <div
                className="flex flex-wrap gap-2 lg:justify-end"
                role="group"
                aria-label="Filtrar por zona"
              >
                {zones.map((z) => (
                  <button
                    key={z}
                    type="button"
                    onClick={() => pickZone(z)}
                    aria-pressed={zone === z}
                    className={cn(
                      "rounded-pill px-4 py-2 text-sm font-semibold transition-colors duration-200",
                      zone === z
                        ? "bg-navy-900 text-white"
                        : "bg-navy-50 text-navy-700 ring-1 ring-navy-900/8 hocus:bg-navy-100"
                    )}
                  >
                    {z}
                  </button>
                ))}
              </div>
            </Reveal>
          )}
        </div>

        <div className="mt-12 space-y-16">
          {visible.map((residencial) => (
            <ResidencialBlock
              key={residencial.id}
              residencial={residencial}
              onOpenModel={openModel}
            />
          ))}
        </div>

        {visible.length === 0 && (
          <p className="mt-12 rounded-card bg-surface-alt p-8 text-center text-ink-500">
            Ahora mismo no tengo residenciales publicados en esta zona.
          </p>
        )}
      </div>

      <ModelDrawer selection={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
