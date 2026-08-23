import { ArrowDown, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { Media } from "@/components/ui/Media";
import { site, valueProp, creditSchemes } from "@/data/site";
import { waLink } from "@/lib/whatsapp";
import { track } from "@/lib/analytics";

export function Hero() {
  return (
    <section id="inicio" className="relative isolate overflow-hidden bg-navy-950">
      {/* Fotografía de fondo; si aún no existe, el degradado de marca sostiene la composición */}
      <Media
        src="/properties/hero.jpg"
        alt=""
        className="absolute inset-0 -z-10"
        imgClassName="object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-brand-gradient opacity-90" aria-hidden="true" />
      <div className="absolute inset-0 -z-10 scrim-bottom" aria-hidden="true" />

      <div className="shell flex min-h-[92dvh] flex-col justify-end pb-16 pt-28 sm:min-h-[88dvh] sm:pb-20 lg:pb-24 lg:pt-36">
        <div className="max-w-3xl animate-fade-up">
          <Badge tone="light" className="mb-7">
            <span className="size-1.5 rounded-pill bg-gold-400" aria-hidden="true" />
            {site.zone}
          </Badge>

          <h1 className="text-hero text-white">
            Tu departamento en{" "}
            <span className="text-gold-gradient">Av. Huayacán</span>, sin
            perderte en el proceso
          </h1>

          {/* Una sola promesa. Antes había dos párrafos compitiendo por la misma atención. */}
          <p className="mt-7 max-w-2xl text-lead text-navy-100">{valueProp.full}</p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button
              as="a"
              href={waLink(
                `Hola ${site.name}, vi tu página y quiero información sobre los departamentos en ${site.zone}.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              size="lg"
              variant="action"
              onClick={() => track("cta_whatsapp", { source: "hero" })}
            >
              <WhatsAppIcon className="size-5" />
              Quiero asesoría gratuita
            </Button>

            <Button as="a" href="#desarrollos" size="lg" variant="outline-light">
              Ver los departamentos
              <ArrowDown className="size-4" />
            </Button>
          </div>

          <p className="mt-6 flex items-center gap-2 text-sm text-navy-200">
            <ShieldCheck className="size-4 shrink-0 text-gold-400" />
            {site.affiliation} · Sin costo para ti · Respuesta el mismo día
          </p>

          <ul className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/12 pt-6">
            <li className="text-eyebrow font-semibold uppercase text-navy-300">
              Créditos que gestiono
            </li>
            {creditSchemes.map((c) => (
              <li key={c.id} className="text-sm font-semibold text-white/90">
                {c.label}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
