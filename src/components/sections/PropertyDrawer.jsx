import {
  BedDouble,
  Bath,
  Car,
  Ruler,
  LandPlot,
  MapPin,
  Check,
  CalendarClock,
} from "lucide-react";
import { Drawer } from "@/components/ui/Drawer";
import { Carousel } from "@/components/ui/Carousel";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { statusMeta } from "@/data/developments";
import { creditSchemes } from "@/data/site";
import { formatMXN, formatArea, formatCount } from "@/lib/format";
import { waPropertyLink } from "@/lib/whatsapp";
import { track } from "@/lib/analytics";

const creditLabel = (id) => creditSchemes.find((c) => c.id === id)?.label ?? id;

export function PropertyDrawer({ dev, onClose }) {
  if (!dev) return null;
  const status = statusMeta[dev.status];

  /* Los datos que la desarrolladora no publica simplemente no aparecen:
     una ficha con "—" en tres casillas se lee como información incompleta. */
  const specs = [
    { icon: BedDouble, value: formatCount(dev.bedrooms), label: "Recámaras" },
    { icon: Bath, value: formatCount(dev.bathrooms), label: "Baños" },
    dev.parking != null && {
      icon: Car,
      value: formatCount(dev.parking),
      label: "Estacionamiento",
    },
    dev.built != null && {
      icon: Ruler,
      value: formatArea(dev.built),
      label: "Construcción",
    },
    dev.lot != null && { icon: LandPlot, value: formatArea(dev.lot), label: "Terreno" },
    { icon: CalendarClock, value: status.label, label: "Disponibilidad" },
  ].filter(Boolean);

  return (
    <Drawer open={Boolean(dev)} onClose={onClose} labelledBy={`dev-${dev.id}-title`}>
      {/* Carrusel: clic en cualquier foto la abre a pantalla completa */}
      <Carousel images={dev.gallery} className="aspect-16/10 w-full">
        <div className="pointer-events-none absolute left-4 top-4">
          <Badge tone={status.tone}>{status.label}</Badge>
        </div>
      </Carousel>

      <div className="p-5 sm:p-7">
        <h2 id={`dev-${dev.id}-title`} className="text-title text-navy-900">
          {dev.name}
        </h2>
        <p className="mt-1.5 flex items-center gap-1.5 text-sm text-ink-500">
          <MapPin className="size-3.5 shrink-0 text-gold-700" />
          {dev.zone} · {dev.area}
        </p>

        <div className="mt-6 flex items-baseline justify-between gap-4 border-y border-hairline py-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-ink-400">
              {dev.priceFrom == null ? "Precio" : "Precio desde"}
            </p>
            <p className="tnum font-display text-display text-navy-900">
              {formatMXN(dev.priceFrom)}
            </p>
          </div>
          {dev.priceFrom != null && dev.built != null && (
            <p className="tnum text-right text-sm text-ink-500">
              ≈ {formatMXN(Math.round(dev.priceFrom / dev.built))}
              <span className="block text-xs text-ink-400">por m² construido</span>
            </p>
          )}
        </div>

        <p className="mt-5 text-lead text-ink-600">{dev.blurb}</p>

        <dl className="mt-6 grid grid-cols-2 gap-4">
          {specs.map(({ icon: Icon, value, label }) => (
            <div key={label} className="rounded-card bg-surface-alt p-3.5">
              <Icon className="size-4 text-gold-700" strokeWidth={1.75} />
              <dd className="tnum mt-2 text-sm font-semibold text-navy-900">{value}</dd>
              <dt className="text-xs text-ink-400">{label}</dt>
            </div>
          ))}
        </dl>

        <h3 className="mt-8 text-sm font-semibold uppercase tracking-wide text-navy-900">
          Por dentro
        </h3>
        <ul className="mt-3 space-y-2">
          {dev.interior.map((h) => (
            <li key={h} className="flex items-start gap-2 text-sm text-ink-600">
              <Check className="mt-0.5 size-4 shrink-0 text-emerald-600" strokeWidth={2.5} />
              {h}
            </li>
          ))}
        </ul>

        <h3 className="mt-8 text-sm font-semibold uppercase tracking-wide text-navy-900">
          Amenidades
        </h3>
        <ul className="mt-3 grid grid-cols-1 gap-2 xs:grid-cols-2">
          {dev.highlights.map((h) => (
            <li key={h} className="flex items-start gap-2 text-sm text-ink-600">
              <Check className="mt-0.5 size-4 shrink-0 text-emerald-600" strokeWidth={2.5} />
              {h}
            </li>
          ))}
        </ul>

        {dev.distances.length > 0 && (
          <>
            <h3 className="mt-8 text-sm font-semibold uppercase tracking-wide text-navy-900">
              Qué tienes cerca
            </h3>
            <dl className="mt-3 divide-y divide-hairline">
              {dev.distances.map((d) => (
                <div key={d.label} className="flex items-baseline justify-between gap-4 py-2.5">
                  <dt className="text-sm text-ink-600">{d.label}</dt>
                  <dd className="tnum shrink-0 text-sm font-semibold text-navy-900">
                    {d.value}
                  </dd>
                </div>
              ))}
            </dl>
          </>
        )}

        {dev.scale.length > 0 && (
          <>
            <h3 className="mt-8 text-sm font-semibold uppercase tracking-wide text-navy-900">
              El conjunto
            </h3>
            <ul className="mt-3 grid grid-cols-2 gap-3">
              {dev.scale.map((s) => (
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
          {dev.credits.map((c) => (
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
          href={waPropertyLink(dev)}
          target="_blank"
          rel="noopener noreferrer"
          size="lg"
          variant="action"
          className="w-full"
          onClick={() => track("cta_whatsapp", { source: "drawer", id: dev.id })}
        >
          <WhatsAppIcon className="size-5" />
          Pedir información y precios
        </Button>
        <p className="mt-2.5 text-center text-xs text-ink-400">
          Te respondo el mismo día. Si después quieres visitarlo, lo agendamos
          por ahí.
        </p>
      </div>
    </Drawer>
  );
}
