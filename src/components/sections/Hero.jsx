import { ArrowDown, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { Media } from "@/components/ui/Media";
import { site, valueProp, lenders } from "@/data/site";
import { useAutos } from "@/context/AutosContext";
import { formatMXN } from "@/lib/format";
import { waLink } from "@/lib/whatsapp";
import { track } from "@/lib/analytics";

export function Hero() {
  const { status, autos } = useAutos();
  const forSale = autos.filter((a) => a.status !== "vendido");
  const minPrice = forSale.length ? Math.min(...forSale.map((a) => a.price)) : null;
  const stock =
    status !== "ready" || minPrice === null
      ? null
      : `${forSale.length} ${forSale.length === 1 ? "auto" : "autos"} desde ${formatMXN(minPrice)}`;

  return (
    <section id="inicio" className="relative isolate overflow-hidden bg-navy-950">
      <Media
        src="/marca/hero.jpg"
        alt=""
        priority
        className="absolute inset-0 -z-10"
        imgClassName="object-cover object-[70%_center]"
      />
      <div className="absolute inset-0 -z-10 bg-brand-gradient opacity-85" aria-hidden="true" />
      <div className="absolute inset-0 -z-10 scrim-bottom" aria-hidden="true" />

      <div className="shell flex min-h-[92dvh] flex-col justify-end pb-16 pt-28 sm:min-h-[88dvh] sm:pb-20 lg:pb-24 lg:pt-36">
        <div className="max-w-3xl animate-fade-up">
          <img
            src={site.employerLogoOnDark}
            alt={site.employer}
            width={261}
            height={107}
            className="h-14 w-auto sm:h-16"
          />

          <h1 className="mt-8 text-hero text-white">
            Estrena tu próximo auto en{" "}
            <span className="text-gold-400">Cancún</span>
          </h1>

          <p className="mt-7 max-w-2xl text-lead text-navy-100">{valueProp.full}</p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button as="a" href="#autos" size="lg" variant="gold">
              Ver autos disponibles
              <ArrowDown className="size-4" />
            </Button>

            <Button
              as="a"
              href={waLink(
                `Hola ${site.name}, vi tu página y quiero que me ayudes a encontrar un auto. ¿Me puedes precalificar?`
              )}
              target="_blank"
              rel="noopener noreferrer"
              size="lg"
              variant="outline-light"
              onClick={() => track("cta_whatsapp", { source: "hero" })}
            >
              <WhatsAppIcon className="size-5" />
              Precalifícame por WhatsApp
            </Button>
          </div>

          <p className="mt-6 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-navy-200">
            <ShieldCheck className="size-4 shrink-0 text-gold-400" />
            {stock ? `${stock} · ${site.affiliation}` : site.affiliation}
          </p>

          <ul className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/12 pt-6">
            <li className="text-eyebrow font-semibold uppercase text-navy-300">
              Financiamiento con
            </li>
            {lenders.map((l) => (
              <li key={l} className="text-sm font-semibold text-white/85">
                {l}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
