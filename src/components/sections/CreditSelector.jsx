import { useRef, useState } from "react";
import { Check, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { activeCredits } from "@/data/credits";
import { waCreditLink } from "@/lib/whatsapp";
import { track } from "@/lib/analytics";
import { cn } from "@/lib/cn";

/**
 * Selector de esquemas de crédito.
 *
 * Implementa el patrón de pestañas de la WAI-ARIA Authoring Practices:
 * tablist/tab/tabpanel, tabindex móvil (solo la activa es tabulable) y
 * navegación con flechas, Inicio y Fin. Un tablist mal hecho deja fuera a
 * quien navega con teclado justo en la sección que decide la compra.
 */
export function CreditSelector() {
  const [active, setActive] = useState(activeCredits[0].id);
  const tabRefs = useRef([]);

  const index = activeCredits.findIndex((c) => c.id === active);
  const current = activeCredits[index];

  function select(i) {
    const next = activeCredits[i];
    setActive(next.id);
    tabRefs.current[i]?.focus();
    track("select_credit", { scheme: next.id });
  }

  function onKeyDown(e) {
    const last = activeCredits.length - 1;
    const moves = {
      ArrowRight: index === last ? 0 : index + 1,
      ArrowLeft: index === 0 ? last : index - 1,
      Home: 0,
      End: last,
    };
    if (!(e.key in moves)) return;
    e.preventDefault();
    select(moves[e.key]);
  }

  return (
    <Reveal
      id="financiamiento"
      className="mt-20 scroll-mt-28 overflow-hidden rounded-panel bg-white shadow-panel"
    >
      <div className="border-b border-hairline p-6 sm:p-8">
        <p className="eyebrow">Financiamiento</p>
        <h3 className="mt-3 text-title text-navy-900">¿Cómo quieres pagar tu auto?</h3>
        <p className="mt-3 max-w-content text-ink-500">
          Enganche desde 20% y plazos de 12 a 60 meses con bancos y financieras.
          Elige una opción y te digo qué necesitas tener listo.
        </p>
      </div>

      <div
        role="tablist"
        aria-label="Esquemas de crédito"
        onKeyDown={onKeyDown}
        className="flex gap-1 overflow-x-auto border-b border-hairline bg-surface-alt px-4 sm:px-6"
      >
        {activeCredits.map((c, i) => {
          const selected = c.id === active;
          return (
            <button
              key={c.id}
              ref={(el) => (tabRefs.current[i] = el)}
              role="tab"
              id={`tab-${c.id}`}
              aria-selected={selected}
              aria-controls={`panel-${c.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => select(i)}
              className={cn(
                "relative shrink-0 whitespace-nowrap px-4 py-4 text-sm font-semibold transition-colors duration-200",
                selected
                  ? "text-navy-900"
                  : "text-ink-400 hocus:text-navy-700"
              )}
            >
              {c.label}
              {/* Indicador dorado: el subrayado marca la pestaña sin depender del color del texto */}
              <span
                className={cn(
                  "absolute inset-x-3 bottom-0 h-0.5 rounded-pill transition-opacity duration-200",
                  selected ? "bg-gold-500 opacity-100" : "opacity-0"
                )}
                aria-hidden="true"
              />
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        id={`panel-${current.id}`}
        aria-labelledby={`tab-${current.id}`}
        tabIndex={0}
        className="p-6 outline-none sm:p-8"
      >
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
          <div>
            <p className="text-eyebrow font-semibold uppercase text-gold-700">
              {current.tagline}
            </p>
            <p className="mt-3 text-lead text-ink-600">{current.body}</p>
            <p className="mt-5 rounded-card bg-surface-alt p-4 text-sm text-ink-600">
              <ChevronRight
                className="mr-1 inline size-4 -translate-y-px text-gold-700"
                aria-hidden="true"
              />
              {current.note}
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wide text-navy-900">
              Qué necesitas tener listo
            </h4>
            <ul className="mt-4 space-y-3">
              {current.requirements.map((r) => (
                <li key={r} className="flex items-start gap-2.5 text-sm text-ink-600">
                  <Check
                    className="mt-0.5 size-4 shrink-0 text-emerald-600"
                    strokeWidth={2.5}
                  />
                  {r}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-hairline pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-ink-400">
            Tasa y mensualidad cambian según la institución y tu perfil. Lo
            reviso con tus datos reales, no con un promedio.
          </p>
          <Button
            as="a"
            href={waCreditLink(current)}
            target="_blank"
            rel="noopener noreferrer"
            size="lg"
            variant="action"
            className="shrink-0"
            onClick={() => track("cta_whatsapp", { source: "credits", scheme: current.id })}
          >
            <WhatsAppIcon className="size-5" />
            {current.id === "contado" ? "Preguntar disponibilidad" : "Precalificarme"}
          </Button>
        </div>
      </div>
    </Reveal>
  );
}
