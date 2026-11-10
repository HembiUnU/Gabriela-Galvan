import { BedDouble, Bath, Car, Ruler, ArrowRight, Images, Play } from "lucide-react";
import { Media } from "@/components/ui/Media";
import { Badge } from "@/components/ui/Badge";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { formatMXN, formatArea, formatCount } from "@/lib/format";
import { countMedia } from "@/lib/media";
import { waModelLink } from "@/lib/whatsapp";
import { track } from "@/lib/analytics";

/**
 * Tarjeta de un modelo de departamento.
 *
 * Solo muestra lo que distingue a ESTE modelo de los demás del mismo
 * residencial: recámaras, baños, estacionamiento y superficie. La ubicación,
 * las amenidades y los créditos ya están en la cabecera del residencial, así
 * que repetirlos en cada tarjeta sería ruido.
 */
export function ModelCard({ residencial, model, onOpen }) {
  const cover = model.gallery[0];
  const media = countMedia(model.gallery);

  /* Un dato no publicado se omite: una casilla vacía resta más credibilidad
     que la casilla ausente. */
  const specs = [
    model.bedrooms != null && {
      icon: BedDouble,
      value: formatCount(model.bedrooms),
      label: "recámaras",
    },
    model.bathrooms != null && {
      icon: Bath,
      value: formatCount(model.bathrooms),
      label: "baños",
    },
    model.parking != null && {
      icon: Car,
      value: formatCount(model.parking),
      label: "estacionamiento",
    },
    model.built != null && {
      icon: Ruler,
      value: formatArea(model.built),
      label: "construcción",
    },
  ].filter(Boolean);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-card bg-white shadow-card ring-1 ring-navy-900/5 transition-shadow duration-300 ease-out-soft hover:shadow-card-hover">
      <Media
        src={cover?.src}
        alt={`Modelo ${model.name} en ${residencial.name}`}
        className="aspect-4/3 w-full"
        imgClassName="object-cover transition-transform duration-700 ease-out-soft group-hover:scale-[1.04]"
      >
        <div className="absolute inset-x-0 bottom-0 h-2/3 scrim-bottom" aria-hidden="true" />

        <div className="absolute left-3 top-3">
          <Badge tone="gold">Modelo {model.name}</Badge>
        </div>

        {/* Señala que hay galería: el video anunciado sube los clics a la ficha */}
        {media.total > 1 && (
          <span className="absolute right-3 top-3 flex items-center gap-2 rounded-pill bg-navy-950/45 px-2.5 py-1.5 text-xs font-semibold text-white backdrop-blur-sm">
            <span className="flex items-center gap-1">
              <Images className="size-3.5" aria-hidden="true" />
              <span className="tnum">{media.photos}</span>
              <span className="sr-only">fotos</span>
            </span>
            {media.videos > 0 && (
              <span className="flex items-center gap-1 border-l border-white/25 pl-2">
                <Play className="size-3" fill="currentColor" aria-hidden="true" />
                <span className="tnum">{media.videos}</span>
                <span className="sr-only">video</span>
              </span>
            )}
          </span>
        )}

        <div className="absolute inset-x-4 bottom-3">
          <p className="text-xs font-medium uppercase tracking-wide text-white/70">
            {model.priceFrom == null ? model.unitType : "Desde"}
          </p>
          <p className="tnum font-display text-2xl font-semibold text-white">
            {formatMXN(model.priceFrom)}
          </p>
        </div>
      </Media>

      <div className="flex flex-1 flex-col p-5">
        <h4 className="font-display text-lg font-semibold text-navy-900">
          Modelo {model.name}
        </h4>
        {model.blurb && (
          <p className="mt-2 text-sm leading-relaxed text-ink-500">{model.blurb}</p>
        )}

        {specs.length === 0 ? (
          <p className="mt-5 rounded-card border border-dashed border-navy-900/15 px-4 py-3 text-sm text-ink-400">
            Ficha técnica por confirmar. Pregúntame y te la paso completa.
          </p>
        ) : (
        <dl className="mt-5 grid grid-cols-2 gap-3 border-y border-hairline py-4">
          {specs.map(({ icon: Icon, value, label }) => (
            <div key={label} className="flex items-center gap-2">
              <Icon className="size-4 shrink-0 text-navy-400" strokeWidth={1.75} />
              <div className="min-w-0">
                <dt className="sr-only">{label}</dt>
                <dd className="tnum truncate text-sm font-semibold text-navy-900">
                  {value} <span className="font-normal text-ink-400">{label}</span>
                </dd>
              </div>
            </div>
          ))}
        </dl>
        )}

        {/* Dos salidas: baja intención abre la ficha, alta intención va al chat */}
        <div className="mt-auto flex items-center gap-2 pt-5">
          <button
            type="button"
            onClick={() => onOpen(residencial, model)}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-pill border border-navy-900/15 px-4 py-2.5 text-sm font-semibold text-navy-900 transition-colors duration-200 hocus:border-navy-900/35 hocus:bg-navy-50"
          >
            Ver fotos y ficha
            <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </button>

          <a
            href={waModelLink(residencial, model)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              track("cta_whatsapp", {
                source: "model_card",
                residencial: residencial.id,
                model: model.id,
              })
            }
            aria-label={`Preguntar por el modelo ${model.name} en WhatsApp`}
            className="grid size-11 shrink-0 place-items-center rounded-pill bg-action text-white transition-colors duration-200 hocus:bg-emerald-700"
          >
            <WhatsAppIcon className="size-5" />
          </a>
        </div>
      </div>
    </article>
  );
}
