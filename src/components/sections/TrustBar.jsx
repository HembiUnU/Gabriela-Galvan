import { Reveal } from "@/components/ui/Reveal";
import { trustStats, lenders } from "@/data/site";

/**
 * Franja de confianza justo debajo del hero: condiciones concretas primero
 * y después las instituciones con las que se puede financiar.
 */
export function TrustBar() {
  return (
    <section aria-label="Condiciones de compra" className="border-b border-hairline bg-surface-alt">
      <div className="shell py-10 sm:py-12">
        <Reveal className="grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4">
          {trustStats.map((s) => (
            <div key={s.label}>
              <p className="tnum text-title font-display font-semibold text-navy-900">
                {s.value}
              </p>
              <p className="mt-1 text-sm leading-snug text-ink-500">{s.label}</p>
            </div>
          ))}
        </Reveal>
      </div>

      {/* Marquesina de instituciones: continua y detenible al pasar el cursor */}
      <div className="group relative overflow-hidden border-t border-hairline py-4">
        <div
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-linear-to-r from-bone-100 to-transparent"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-linear-to-l from-bone-100 to-transparent"
          aria-hidden="true"
        />
        <div className="flex w-max animate-marquee items-center gap-10 group-hover:[animation-play-state:paused]">
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy === 1} className="flex items-center gap-10 pr-10">
              {lenders.map((l) => (
                <li
                  key={l}
                  className="shrink-0 whitespace-nowrap font-display text-lg font-semibold text-navy-800"
                >
                  {l}
                </li>
              ))}
              <li className="shrink-0 whitespace-nowrap text-sm font-semibold uppercase tracking-wide text-gold-700">
                Contado o financiado
              </li>
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
