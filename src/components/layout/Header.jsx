import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { useLockBodyScroll } from "@/hooks/useLockBodyScroll";
import { site, nav } from "@/data/site";
import { waLink, defaultMessage } from "@/lib/whatsapp";
import { track } from "@/lib/analytics";
import { cn } from "@/lib/cn";

/**
 * Cabecera de navegación por anclas.
 * Transparente sobre el hero y sólida al hacer scroll: la fotografía de
 * fachada es el primer argumento de venta y no debe competir con una barra.
 */
export function Header() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);

  useLockBodyScroll(open);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-60 transition-colors duration-300 ease-out-soft",
        solid || open
          ? "border-b border-white/10 bg-navy-950/90 backdrop-blur-md"
          : "border-b border-transparent"
      )}
    >
      <a
        href="#residenciales"
        className="sr-only-focusable absolute left-4 top-4 z-10 rounded-pill bg-white px-4 py-2 text-sm font-semibold text-navy-900"
      >
        Saltar al contenido
      </a>

      <div className="shell flex h-18 items-center justify-between gap-6">
        <a href="#inicio" className="group flex shrink-0 items-center gap-2.5 sm:gap-3">
          {/* alt vacío a propósito: el nombre va escrito al lado y un lector
              de pantalla no debe anunciarlo dos veces. */}
          <img
            src="/Logo_Gabriela.png"
            alt=""
            width={40}
            height={40}
            className="size-9 shrink-0 rounded-xl ring-1 ring-white/10 transition-transform duration-300 ease-out-soft group-hover:scale-105 sm:size-10"
          />
          <span className="leading-tight">
            <span className="block font-display text-base font-semibold text-white sm:text-lg">
              {site.name}
            </span>
            <span className="block text-[0.625rem] uppercase tracking-[0.16em] text-gold-400 sm:text-[0.6875rem]">
              {site.role}
            </span>
          </span>
        </a>

        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="rounded-pill px-3.5 py-2 text-sm font-medium text-white/80 transition-colors duration-200 hocus:bg-white/10 hocus:text-white"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Button
            as="a"
            href={waLink(defaultMessage)}
            target="_blank"
            rel="noopener noreferrer"
            size="sm"
            variant="action"
            className="hidden sm:inline-flex"
            onClick={() => track("cta_whatsapp", { source: "header" })}
          >
            <WhatsAppIcon className="size-4" />
            WhatsApp
          </Button>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="menu-movil"
            className="grid size-10 place-items-center rounded-pill text-white transition-colors hocus:bg-white/10 lg:hidden"
          >
            {open ? <Menu className="size-5 rotate-90" /> : <Menu className="size-5" />}
            <span className="sr-only">{open ? "Cerrar menú" : "Abrir menú"}</span>
          </button>
        </div>
      </div>

      {open && (
        <div id="menu-movil" className="animate-fade-in border-t border-white/10 lg:hidden">
          <nav aria-label="Móvil" className="shell py-4">
            <ul className="flex flex-col">
              {nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between border-b border-white/8 py-3.5 text-base font-medium text-white/90"
                  >
                    {item.label}
                    <X className="size-4 -rotate-45 text-gold-400" />
                  </a>
                </li>
              ))}
            </ul>
            <Button
              as="a"
              href={waLink(defaultMessage)}
              target="_blank"
              rel="noopener noreferrer"
              size="lg"
              variant="action"
              className="mt-5 w-full"
              onClick={() => track("cta_whatsapp", { source: "header_mobile" })}
            >
              <WhatsAppIcon className="size-5" />
              Escríbeme por WhatsApp
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
}
