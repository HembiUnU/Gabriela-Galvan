import { MapPin, Check } from "lucide-react";
import { Carousel } from "@/components/ui/Carousel";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { ModelCard } from "./ModelCard";
import { statusMeta, locationLabel } from "@/data/residenciales";
import { creditSchemes } from "@/data/site";
import { waResidencialLink } from "@/lib/whatsapp";
import { track } from "@/lib/analytics";
import { cn } from "@/lib/cn";

const creditLabel = (id) => creditSchemes.find((c) => c.id === id)?.label ?? id;

/**
 * Un residencial con sus modelos.
 *
 * La cabecera responde "¿dónde voy a vivir?" —ubicación, amenidades, escala—
 * y debajo van los modelos, que responden "¿qué voy a comprar?".
 *
 * SEPARACIÓN VISUAL: con varios residenciales seguidos, un marco de un solo
 * tono claro no basta —página blanca, bloque hueso y tarjetas blancas son
 * tres valores casi idénticos y el ojo no encuentra el borde—. Por eso cada
 * bloque abre con una franja navy: el salto de claro a oscuro marca dónde
 * empieza un residencial nuevo sin que haya que leer nada.
 */
export function ResidencialBlock({ residencial, onOpenModel }) {
  const status = statusMeta[residencial.status];
  const models = residencial.models;

  return (
    <article
      id={`residencial-${residencial.id}`}
      className="scroll-mt-28 overflow-hidden rounded-panel bg-surface-alt shadow-panel ring-1 ring-navy-900/10"
    >
      {/* Franja de identidad: lo primero que se ve de cada residencial */}
      <header className="bg-navy-900 px-5 py-6 sm:px-8 sm:py-7">
        <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-3">
          <div className="min-w-0">
            <p className="eyebrow-on-dark">Residencial</p>
            <h3 className="mt-2 font-display text-display text-white">
              {residencial.name}
            </h3>
            <p className="mt-2 flex items-center gap-1.5 text-sm text-navy-200">
              <MapPin className="size-4 shrink-0 text-gold-400" />
              {locationLabel(residencial)}
            </p>
          </div>
          <Badge tone={status.tone} className="mt-1 shrink-0">
            {status.label}
          </Badge>
        </div>
      </header>

      <div className="p-5 sm:p-8">
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
          {/* Galería del conjunto: fachada y vista aérea, ampliables */}
          <Reveal>
            <Carousel
              images={residencial.gallery}
              className="aspect-4/3 w-full overflow-hidden rounded-card shadow-card ring-1 ring-navy-900/10"
            />
          </Reveal>

          <Reveal delay={90} className="flex flex-col">
            {residencial.blurb && (
              <p className="text-lead text-ink-600">{residencial.blurb}</p>
            )}

            {residencial.scale.length > 0 && (
              <dl
                className={cn(
                  "grid grid-cols-2 gap-x-6 gap-y-4 border-y border-hairline py-5 sm:grid-cols-4",
                  residencial.blurb && "mt-6"
                )}
              >
                {residencial.scale.map((s) => (
                  <div key={s.label}>
                    <dd className="tnum font-display text-xl font-semibold text-navy-900">
                      {s.number}
                    </dd>
                    <dt className="mt-0.5 text-xs leading-snug text-ink-400">
                      {s.label}
                    </dt>
                  </div>
                ))}
              </dl>
            )}

            {residencial.amenities.length > 0 && (
              <>
                <h4 className="mt-6 text-sm font-semibold uppercase tracking-wide text-navy-900">
                  Amenidades del conjunto
                </h4>
                <ul className="mt-3 grid grid-cols-1 gap-x-6 gap-y-2 sm:grid-cols-2">
                  {residencial.amenities.map((a) => (
                    <li
                      key={a}
                      className="flex items-start gap-2 text-sm text-ink-600"
                    >
                      <Check
                        className="mt-0.5 size-4 shrink-0 text-emerald-600"
                        strokeWidth={2.5}
                      />
                      {a}
                    </li>
                  ))}
                </ul>
              </>
            )}

            <ul className="mt-6 flex flex-wrap gap-1.5">
              {residencial.credits.map((c) => (
                <li key={c}>
                  <Badge tone="soft">{creditLabel(c)}</Badge>
                </li>
              ))}
            </ul>

            <Button
              as="a"
              href={waResidencialLink(residencial)}
              target="_blank"
              rel="noopener noreferrer"
              size="lg"
              variant="action"
              className="mt-7 self-start"
              onClick={() =>
                track("cta_whatsapp", {
                  source: "residencial",
                  residencial: residencial.id,
                })
              }
            >
              <WhatsAppIcon className="size-5" />
              Preguntar por {residencial.name}
            </Button>
          </Reveal>
        </div>

        {/* Modelos del residencial */}
        <div className="mt-12 border-t border-hairline pt-10">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h4 className="font-display text-title text-navy-900">
              {models.length === 1
                ? "Modelo disponible"
                : `Modelos disponibles (${models.length})`}
            </h4>
            {models.length > 1 && (
              <p className="text-sm text-ink-400">
                Mismas amenidades, distinta distribución.
              </p>
            )}
          </div>

          <div
            className={cn(
              "mt-8",
              models.length === 1
                ? "mx-auto max-w-xl"
                : "grid gap-6 sm:grid-cols-2 xl:grid-cols-3"
            )}
          >
            {models.map((model, i) => (
              <Reveal key={model.id} delay={Math.min(i, 3) * 90} className="h-full">
                <ModelCard
                  residencial={residencial}
                  model={model}
                  onOpen={onOpenModel}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
