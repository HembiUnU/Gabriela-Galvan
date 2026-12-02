import {
  BedDouble,
  Bath,
  Car,
  Ruler,
  LandPlot,
  MapPin,
  Check,
  CalendarClock,
  Building2,
} from "lucide-react";
import { Drawer } from "@/components/ui/Drawer";
import { Carousel } from "@/components/ui/Carousel";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { statusMeta, modelGallery, locationLabel } from "@/data/residenciales";
import { creditSchemes } from "@/data/site";
import { formatMXN, formatArea, formatCount } from "@/lib/format";
import { waModelLink } from "@/lib/whatsapp";
import { track } from "@/lib/analytics";

const creditLabel = (id) => creditSchemes.find((c) => c.id === id)?.label ?? id;

/**
 * Ficha de un modelo.
 *
 * Primero lo propio de la unidad —superficie, distribución, precio— y luego,
 * bajo un separador explícito, lo que hereda del residencial. Mezclarlo
 * confunde: un comprador que compara dos modelos del mismo conjunto necesita
 * ver de un vistazo qué cambia y qué no.
 */
export function ModelDrawer({ selection, onClose }) {
  if (!selection) return null;
  const { residencial, model } = selection;
  const status = statusMeta[residencial.status];

  /* Un dato no publicado se omite en lugar de mostrar un guion. */
  const specs = [
    model.bedrooms != null && {
      icon: BedDouble,
      value: formatCount(model.bedrooms),
      label: "Recámaras",
    },
    model.bathrooms != null && {
      icon: Bath,
      value: formatCount(model.bathrooms),
      label: "Baños",
    },
    model.parking != null && {
      icon: Car,
      value: formatCount(model.parking),
      label: "Estacionamiento",
    },
    model.built != null && {
      icon: Ruler,
      value: formatArea(model.built),
      label: "Construcción",
    },
    model.lot != null && {
      icon: LandPlot,
      value: formatArea(model.lot),
      label: "Terreno",
    },
    { icon: CalendarClock, value: status.label, label: "Disponibilidad" },
  ].filter(Boolean);

  const titleId = `model-${residencial.id}-${model.id}-title`;

  return (
    <Drawer open onClose={onClose} labelledBy={titleId}>
      {/* Interior del modelo primero, conjunto después */}
      <Carousel
        images={modelGallery(residencial, model)}
        className="aspect-16/10 w-full"
      >
        <div className="pointer-events-none absolute left-4 top-4">
          <Badge tone={status.tone}>{status.label}</Badge>
        </div>
      </Carousel>

      <div className="p-5 sm:p-7">
        <p className="eyebrow">Modelo</p>
        <h2 id={titleId} className="mt-1.5 font-display text-title text-navy-900">
          {model.name}
        </h2>
        <p className="mt-1.5 flex flex-wrap items-center gap-x-1.5 gap-y-1 text-sm text-ink-500">
          <Building2 className="size-3.5 shrink-0 text-gold-700" />
          <span className="font-semibold text-navy-900">{residencial.name}</span>
          <span aria-hidden="true">·</span>
          <MapPin className="size-3.5 shrink-0 text-gold-700" />
          {locationLabel(residencial)}
        </p>

        <div className="mt-6 flex items-baseline justify-between gap-4 border-y border-hairline py-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-ink-400">
              {model.priceFrom == null ? "Precio" : "Precio desde"}
            </p>
            <p className="tnum font-display text-display text-navy-900">
              {formatMXN(model.priceFrom)}
            </p>
          </div>
          {model.priceFrom != null && model.built != null && (
            <p className="tnum text-right text-sm text-ink-500">
              ≈ {formatMXN(Math.round(model.priceFrom / model.built))}
              <span className="block text-xs text-ink-400">por m² construido</span>
            </p>
          )}
        </div>

        {model.blurb && (
          <p className="mt-5 text-lead text-ink-600">{model.blurb}</p>
        )}

        <dl className="mt-6 grid grid-cols-2 gap-4">
          {specs.map(({ icon: Icon, value, label }) => (
            <div key={label} className="rounded-card bg-surface-alt p-3.5">
              <Icon className="size-4 text-gold-700" strokeWidth={1.75} />
              <dd className="tnum mt-2 text-sm font-semibold text-navy-900">{value}</dd>
              <dt className="text-xs text-ink-400">{label}</dt>
            </div>
          ))}
        </dl>

        {model.interior.length > 0 && (
          <>
            <h3 className="mt-8 text-sm font-semibold uppercase tracking-wide text-navy-900">
              Por dentro
            </h3>
            <ul className="mt-3 space-y-2">
              {model.interior.map((h) => (
                <li key={h} className="flex items-start gap-2 text-sm text-ink-600">
                  <Check
                    className="mt-0.5 size-4 shrink-0 text-emerald-600"
                    strokeWidth={2.5}
                  />
                  {h}
                </li>
              ))}
            </ul>
          </>
        )}

        {/* Separador: de aquí en adelante, lo que comparten todos los modelos */}
        <div className="mt-10 flex items-center gap-3">
          <span className="h-px flex-1 bg-hairline" aria-hidden="true" />
          <span className="text-eyebrow font-semibold uppercase text-gold-700">
            Del residencial {residencial.name}
          </span>
          <span className="h-px flex-1 bg-hairline" aria-hidden="true" />
        </div>

        <h3 className="mt-8 text-sm font-semibold uppercase tracking-wide text-navy-900">
          Amenidades
        </h3>
        <ul className="mt-3 grid grid-cols-1 gap-2 xs:grid-cols-2">
          {residencial.amenities.map((a) => (
            <li key={a} className="flex items-start gap-2 text-sm text-ink-600">
              <Check className="mt-0.5 size-4 shrink-0 text-emerald-600" strokeWidth={2.5} />
              {a}
            </li>
          ))}
        </ul>

        {residencial.distances.length > 0 && (
          <>
            <h3 className="mt-8 text-sm font-semibold uppercase tracking-wide text-navy-900">
              Qué tienes cerca
            </h3>
            <dl className="mt-3 divide-y divide-hairline">
              {residencial.distances.map((d) => (
                <div
                  key={d.label}
                  className="flex items-baseline justify-between gap-4 py-2.5"
                >
                  <dt className="text-sm text-ink-600">{d.label}</dt>
                  <dd className="tnum shrink-0 text-sm font-semibold text-navy-900">
                    {d.value}
                  </dd>
                </div>
              ))}
            </dl>
          </>
        )}

        {residencial.scale.length > 0 && (
          <>
            <h3 className="mt-8 text-sm font-semibold uppercase tracking-wide text-navy-900">
              El conjunto
            </h3>
            <ul className="mt-3 grid grid-cols-2 gap-3">
              {residencial.scale.map((s) => (
                <li key={s.label} className="rounded-card bg-surface-alt p-3.5">
                  <p className="tnum font-display text-xl font-semibold text-navy-900">
                    {s.number}
                  </p>
                  <p className="text-xs text-ink-400">{s.label}</p>
                </li>
              ))}
            </ul>
          </>
        )}

        <h3 className="mt-8 text-sm font-semibold uppercase tracking-wide text-navy-900">
          Créditos aplicables
        </h3>
        <ul className="mt-3 flex flex-wrap gap-1.5">
          {residencial.credits.map((c) => (
            <li key={c}>
              <Badge tone="soft">{creditLabel(c)}</Badge>
            </li>
          ))}
        </ul>

        <p className="mt-6 text-xs leading-relaxed text-ink-400">
          Precios y disponibilidad sujetos a cambio sin previo aviso por parte de
          la desarrolladora. Imágenes con fines ilustrativos. La información
          mostrada es de carácter informativo y no constituye una oferta
          vinculante.
        </p>
      </div>

      {/* Barra de acción fija: el CTA nunca queda fuera de alcance al hacer scroll */}
      <div className="sticky bottom-0 border-t border-hairline bg-white/95 p-4 backdrop-blur-sm pb-[calc(1rem+env(safe-area-inset-bottom))]">
        <Button
          as="a"
          href={waModelLink(residencial, model)}
          target="_blank"
          rel="noopener noreferrer"
          size="lg"
          variant="action"
          className="w-full"
          onClick={() =>
            track("cta_whatsapp", {
              source: "model_drawer",
              residencial: residencial.id,
              model: model.id,
            })
          }
        >
          <WhatsAppIcon className="size-5" />
          Pedir información y precios
        </Button>
        <p className="mt-2.5 text-center text-xs text-ink-400">
          Te daré respuesta rápida. Si después quieres visitarlo, te lo agendo
          por ahí.
        </p>
      </div>
    </Drawer>
  );
}
