import {
  CalendarDays,
  Gauge,
  Cog,
  Users,
  Fuel,
  FileText,
  UserCheck,
  Check,
  ShieldCheck,
  Wallet,
  CarFront,
} from "lucide-react";
import { Drawer } from "@/components/ui/Drawer";
import { Carousel } from "@/components/ui/Carousel";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { statusMeta, types } from "@/data/autos";
import { site, financing } from "@/data/site";
import { formatMXN, formatKm, downPayment } from "@/lib/format";
import { waAutoLink } from "@/lib/whatsapp";
import { track } from "@/lib/analytics";

const typeLabel = (id) => types.find((t) => t.id === id)?.label ?? id;

/**
 * Ficha de un auto: galería, precio, ficha técnica y financiamiento.
 * Un dato que el catálogo no trae se omite en lugar de mostrar un guion.
 */
export function AutoDrawer({ auto, onClose }) {
  if (!auto) return null;
  const status = statusMeta[auto.status];
  const sold = auto.status === "vendido";
  const enganche = downPayment(auto.price, financing.minDownPayment);

  const specs = [
    { icon: CalendarDays, value: auto.year, label: "Modelo" },
    { icon: Gauge, value: formatKm(auto.km) ?? "A consultar", label: "Kilometraje" },
    { icon: Cog, value: auto.transmission, label: "Transmisión" },
    { icon: CarFront, value: typeLabel(auto.type), label: "Tipo" },
    auto.passengers != null && { icon: Users, value: `${auto.passengers}`, label: "Pasajeros" },
    auto.engine && { icon: Fuel, value: auto.engine, label: "Motor" },
    auto.invoice && { icon: FileText, value: auto.invoice, label: "Factura" },
    auto.owners && { icon: UserCheck, value: auto.owners, label: "Dueños" },
  ].filter(Boolean);

  const titleId = `auto-${auto.id}-title`;

  function cta(source, intent) {
    track("cta_whatsapp", { source, auto: auto.id });
    return waAutoLink(auto, intent);
  }

  return (
    <Drawer open onClose={onClose} labelledBy={titleId}>
      <Carousel images={auto.gallery} className="aspect-4/3 w-full">
        <div className="pointer-events-none absolute left-4 top-4">
          <Badge tone={status.tone}>{status.label}</Badge>
        </div>
      </Carousel>

      <div className="p-5 sm:p-7">
        <p className="eyebrow">Seminuevo · Modelo {auto.year}</p>
        <h2 id={titleId} className="mt-1.5 font-display text-title text-navy-900">
          {auto.title}
        </h2>

        <div className="mt-5 flex flex-wrap items-end justify-between gap-4 border-y border-hairline py-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-ink-400">
              Precio fijo
            </p>
            <p className="tnum font-display text-display text-navy-900">
              {formatMXN(auto.price)}
            </p>
          </div>
          {enganche != null && !sold && (
            <p className="tnum text-right text-sm text-ink-500">
              Enganche desde
              <span className="block font-display text-xl font-semibold text-navy-900">
                {formatMXN(enganche)}
              </span>
              <span className="block text-xs text-ink-400">
                20% · {financing.termMonths.min} a {financing.termMonths.max} meses
              </span>
            </p>
          )}
        </div>

        <p className="mt-5 text-lead text-ink-600">{auto.blurb}</p>

        <dl className="mt-6 grid grid-cols-2 gap-3">
          {specs.map(({ icon: Icon, value, label }) => (
            <div key={label} className="rounded-card bg-surface-alt p-3.5">
              <Icon className="size-4 text-gold-700" strokeWidth={1.75} aria-hidden="true" />
              <dd className="tnum mt-2 text-sm font-semibold text-navy-900">{value}</dd>
              <dt className="text-xs text-ink-400">{label}</dt>
            </div>
          ))}
        </dl>

        {auto.highlights.length > 0 && (
          <>
            <h3 className="mt-8 text-sm font-semibold uppercase tracking-wide text-navy-900">
              Lo que destaca
            </h3>
            <ul className="mt-3 space-y-2">
              {auto.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2 text-sm text-ink-600">
                  <Check className="mt-0.5 size-4 shrink-0 text-emerald-600" strokeWidth={2.5} />
                  {h}
                </li>
              ))}
            </ul>
          </>
        )}

        {/* Lo que aplica a todos los autos de la agencia */}
        <div className="mt-8 grid gap-3 sm:grid-cols-2">
          <div className="rounded-card border border-hairline p-4">
            <Wallet className="size-5 text-blue-600" strokeWidth={1.75} aria-hidden="true" />
            <p className="mt-2 text-sm font-semibold text-navy-900">Contado o financiado</p>
            <p className="mt-1 text-xs leading-relaxed text-ink-500">
              Bancos y financieras. Precalificación en {financing.prequalMinutes} minutos.
            </p>
          </div>
          <div className="rounded-card border border-hairline p-4">
            <ShieldCheck className="size-5 text-blue-600" strokeWidth={1.75} aria-hidden="true" />
            <p className="mt-2 text-sm font-semibold text-navy-900">Garantía</p>
            <p className="mt-1 text-xs leading-relaxed text-ink-500">
              Hasta {financing.warrantyYearsMax} años según el auto. Pregúntame cuál aplica a este.
            </p>
          </div>
        </div>

        {!sold && (
          <Button
            as="a"
            href={waAutoLink(auto, "prueba")}
            target="_blank"
            rel="noopener noreferrer"
            size="md"
            variant="outline"
            className="mt-6 w-full"
            onClick={() => cta("auto_drawer_prueba", "prueba")}
          >
            Agendar prueba de manejo en {site.location.name}
          </Button>
        )}

        <p className="mt-6 text-xs leading-relaxed text-ink-400">
          Precio y disponibilidad sujetos a confirmación. El financiamiento está
          sujeto a aprobación; enganche y mensualidad dependen de tu perfil. Las
          placas se ocultan en las fotos por privacidad.
        </p>
      </div>

      {/* Barra de acción fija: el CTA nunca queda fuera de alcance al hacer scroll */}
      {!sold && (
        <div className="sticky bottom-0 border-t border-hairline bg-white/95 p-4 backdrop-blur-sm pb-[calc(1rem+env(safe-area-inset-bottom))]">
          <Button
            as="a"
            href={waAutoLink(auto)}
            target="_blank"
            rel="noopener noreferrer"
            size="lg"
            variant="action"
            className="w-full"
            onClick={() => track("cta_whatsapp", { source: "auto_drawer", auto: auto.id })}
          >
            <WhatsAppIcon className="size-5" />
            Me interesa este auto
          </Button>
        </div>
      )}
    </Drawer>
  );
}
