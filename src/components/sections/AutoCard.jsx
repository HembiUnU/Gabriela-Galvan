import { ArrowRight, CalendarDays, Gauge, Cog, Images } from "lucide-react";
import { Media } from "@/components/ui/Media";
import { Badge } from "@/components/ui/Badge";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { statusMeta, types } from "@/data/autos";
import { formatMXN, formatKm } from "@/lib/format";
import { waAutoLink } from "@/lib/whatsapp";
import { track } from "@/lib/analytics";
import { cn } from "@/lib/cn";

const typeLabel = (id) => types.find((t) => t.id === id)?.label ?? id;

/**
 * Tarjeta de un auto.
 *
 * Responde de un vistazo las tres preguntas que filtran la compra de un
 * seminuevo: cuánto cuesta, de qué año es y cuánto ha rodado. Lo demás
 * vive en la ficha.
 */
export function AutoCard({ auto, onOpen }) {
  const status = statusMeta[auto.status];
  const sold = auto.status === "vendido";
  const km = formatKm(auto.km);

  const specs = [
    { icon: CalendarDays, value: auto.year, label: "Modelo" },
    { icon: Gauge, value: km ?? "Km a consultar", label: "Kilometraje", muted: !km },
    { icon: Cog, value: auto.transmission, label: "Transmisión" },
  ];

  return (
    <article
      className={cn(
        "group flex h-full flex-col overflow-hidden rounded-card bg-white shadow-card ring-1 ring-navy-900/5 transition-shadow duration-300 ease-out-soft hover:shadow-card-hover",
        sold && "opacity-70"
      )}
    >
      <button
        type="button"
        onClick={() => onOpen(auto)}
        className="relative block text-left"
        aria-label={`Ver fotos y detalles de ${auto.title} ${auto.year}`}
      >
        <Media
          src={auto.cover}
          alt={`${auto.title} ${auto.year}`}
          className="aspect-4/3 w-full"
          imgClassName="object-cover transition-transform duration-700 ease-out-soft group-hover:scale-[1.04]"
        >
          <div className="absolute inset-x-0 bottom-0 h-1/2 scrim-bottom" aria-hidden="true" />

          <div className="absolute left-3 top-3 flex gap-1.5">
            <Badge tone="navy">{typeLabel(auto.type)}</Badge>
            {auto.status !== "disponible" && <Badge tone={status.tone}>{status.label}</Badge>}
          </div>

          <span className="absolute right-3 top-3 flex items-center gap-1 rounded-pill bg-navy-950/55 px-2.5 py-1.5 text-xs font-semibold text-white backdrop-blur-sm">
            <Images className="size-3.5" aria-hidden="true" />
            <span className="tnum">{auto.gallery.length}</span>
            <span className="sr-only">fotos</span>
          </span>

          <p className="tnum absolute bottom-3 left-4 font-display text-2xl font-semibold text-white">
            {formatMXN(auto.price)}
          </p>
        </Media>
      </button>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-lg font-semibold leading-snug text-navy-900">
          {auto.brand} {auto.model}
          {auto.version && (
            <span className="font-normal text-ink-500"> {auto.version}</span>
          )}
        </h3>

        <dl className="mt-4 grid grid-cols-3 gap-2 border-y border-hairline py-3.5">
          {specs.map(({ icon: Icon, value, label, muted }) => (
            <div key={label} className="min-w-0">
              <dt className="flex items-center gap-1 text-[0.6875rem] uppercase tracking-wide text-ink-400">
                <Icon className="size-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                <span className="truncate">{label}</span>
              </dt>
              <dd
                className={cn(
                  "tnum mt-1 truncate text-sm font-semibold",
                  muted ? "text-ink-400" : "text-navy-900"
                )}
              >
                {value}
              </dd>
            </div>
          ))}
        </dl>

        {auto.highlights.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-1.5">
            {auto.highlights.slice(0, 2).map((h) => (
              <li key={h}>
                <Badge tone="soft">{h}</Badge>
              </li>
            ))}
          </ul>
        )}

        {/* Dos salidas: baja intención abre la ficha, alta intención va al chat */}
        <div className="mt-auto flex items-center gap-2 pt-5">
          <button
            type="button"
            onClick={() => onOpen(auto)}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-pill border border-navy-900/15 px-4 py-2.5 text-sm font-semibold text-navy-900 transition-colors duration-200 hocus:border-navy-900/35 hocus:bg-navy-50"
          >
            Ver fotos y detalles
            <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </button>

          {!sold && (
            <a
              href={waAutoLink(auto)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track("cta_whatsapp", { source: "auto_card", auto: auto.id })}
              aria-label={`Preguntar por ${auto.title} ${auto.year} en WhatsApp`}
              className="grid size-11 shrink-0 place-items-center rounded-pill bg-action text-white transition-colors duration-200 hocus:bg-emerald-700"
            >
              <WhatsAppIcon className="size-5" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
