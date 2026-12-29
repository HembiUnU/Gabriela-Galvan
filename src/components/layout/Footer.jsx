import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { FacebookIcon } from "@/components/ui/FacebookIcon";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { site, nav } from "@/data/site";
import { disclaimer, privacy } from "@/data/legal";
import { waLink, defaultMessage, formatPhone } from "@/lib/whatsapp";
import { track } from "@/lib/analytics";

export function Footer() {
  const [openPrivacy, setOpenPrivacy] = useState(false);
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy-950 text-navy-200">
      <div className="shell py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2 lg:col-span-1">
            <img
              src={site.employerLogoOnDark}
              alt={site.employer}
              width={261}
              height={107}
              className="h-12 w-auto"
            />
            <p className="mt-5 font-display text-lg font-semibold text-white">
              {site.fullName}
            </p>
            <p className="mt-1 text-eyebrow font-semibold uppercase text-gold-400">
              {site.role}
            </p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed">
              {site.affiliation}. Autos seminuevos en {site.zone}, de contado o financiados.
            </p>

            {site.social.facebook && (
              <a
                href={site.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex size-10 items-center justify-center rounded-pill ring-1 ring-white/15 transition-colors hocus:bg-white/10 hocus:text-white"
              >
                <FacebookIcon className="size-4" />
                <span className="sr-only">Facebook de {site.name}</span>
              </a>
            )}
          </div>

          <nav aria-label="Pie de página">
            <h2 className="text-sm font-semibold text-white">Navegación</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="transition-colors hocus:text-gold-400"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-sm font-semibold text-white">Contacto</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href={waLink(defaultMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => track("cta_whatsapp", { source: "footer" })}
                  className="tnum inline-flex items-center gap-2 transition-colors hocus:text-gold-400"
                >
                  <WhatsAppIcon className="size-4 shrink-0" />
                  {formatPhone()}
                </a>
              </li>
              {site.schedule.map((s) => (
                <li key={s.days} className="tnum">
                  {s.days}: {s.time}
                </li>
              ))}
              <li>
                <a
                  href={site.location.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hocus:text-gold-400"
                >
                  {site.location.name} · {site.location.street}, {site.location.city}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-semibold text-white">Legal</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a href="#privacidad" className="transition-colors hocus:text-gold-400">
                  Aviso de privacidad
                </a>
              </li>
              <li>
                <a href="#sobre-mi" className="transition-colors hocus:text-gold-400">
                  Quién te atiende
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Aviso de privacidad: plegable para no enterrar al usuario en texto */}
        <section id="privacidad" className="mt-14 border-t border-white/10 pt-8">
          <h2>
            <button
              type="button"
              onClick={() => setOpenPrivacy((v) => !v)}
              aria-expanded={openPrivacy}
              aria-controls="privacidad-contenido"
              className="flex w-full items-center justify-between gap-4 text-left text-sm font-semibold text-white"
            >
              {privacy.title}
              <ChevronDown
                className={`size-4 shrink-0 transition-transform duration-200 ${
                  openPrivacy ? "rotate-180" : ""
                }`}
                aria-hidden="true"
              />
            </button>
          </h2>

          {openPrivacy && (
            <div id="privacidad-contenido" className="mt-4 max-w-3xl space-y-3">
              {privacy.body.map((p, i) => (
                <p key={i} className="text-xs leading-relaxed text-navy-300">
                  {p}
                </p>
              ))}
              <p className="text-xs text-navy-400">
                Última actualización: {privacy.updated}
              </p>
            </div>
          )}
        </section>

        {/* Deslinde de marcas: se muestra siempre, no plegado */}
        <p className="mt-8 max-w-4xl border-t border-white/10 pt-8 text-xs leading-relaxed text-navy-400">
          {disclaimer}
        </p>

        <p className="mt-8 text-xs text-navy-400">
          © {year} {site.fullName}. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}
