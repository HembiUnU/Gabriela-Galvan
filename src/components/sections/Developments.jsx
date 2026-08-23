import { useMemo, useState } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { PropertyCard } from "./PropertyCard";
import { PropertyDrawer } from "./PropertyDrawer";
import { developments, zones } from "@/data/developments";
import { track } from "@/lib/analytics";
import { cn } from "@/lib/cn";

export function Developments() {
  const [zone, setZone] = useState("Todas");
  const [selected, setSelected] = useState(null);

  const visible = useMemo(
    () => (zone === "Todas" ? developments : developments.filter((d) => d.zone === zone)),
    [zone]
  );

  function openDev(dev) {
    setSelected(dev);
    track("view_development", { id: dev.id });
  }

  function pickZone(z) {
    setZone(z);
    track("filter_zone", { zone: z });
  }

  return (
    <section id="desarrollos" className="section bg-surface">
      <div className="shell">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Av. Huayacán, Cancún"
            title="El departamento que te muestro"
            lead="Trabajo directamente con la desarrolladora, así que el precio que te doy es el de lista."
          />

          {/* Con un solo desarrollo el filtro es ruido; aparece al crecer el inventario */}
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

        {/* Con un solo producto la rejilla deja la tarjeta descuadrada:
            se centra y se le da ancho de lectura. */}
        <div
          className={cn(
            "mt-12",
            visible.length === 1 ? "mx-auto max-w-xl" : "grid gap-6 sm:grid-cols-2"
          )}
        >
          {visible.map((dev, i) => (
            <Reveal key={dev.id} delay={Math.min(i, 3) * 90} className="h-full">
              <PropertyCard dev={dev} onOpen={openDev} />
            </Reveal>
          ))}
        </div>

        {visible.length === 0 && (
          <p className="mt-12 rounded-card bg-surface-alt p-8 text-center text-ink-500">
            Ahora mismo no tengo inventario publicado en esta zona.
          </p>
        )}
      </div>

      <PropertyDrawer dev={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
