import { Wallet, FileCheck2, Tag, ShieldCheck, Quote } from "lucide-react";
import { Media } from "@/components/ui/Media";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { about } from "@/data/about";
import { site } from "@/data/site";
import { waLink } from "@/lib/whatsapp";
import { track } from "@/lib/analytics";

const icons = {
  wallet: Wallet,
  "file-check": FileCheck2,
  tag: Tag,
  shield: ShieldCheck,
};

export function About() {
  return (
    <section id="sobre-mi" className="section bg-surface-alt">
      <div className="shell">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Retrato: pesa más que cualquier párrafo en un negocio de confianza */}
          <Reveal className="lg:col-span-5">
            <div className="relative">
              <Media
                src={about.photo}
                alt={about.photoAlt}
                className="aspect-4/5 w-full rounded-panel shadow-panel"
                imgClassName="object-cover object-top"
              />
              <div
                className="pointer-events-none absolute -bottom-3 -right-3 -z-10 h-full w-full rounded-panel border border-gold-500/40"
                aria-hidden="true"
              />
              <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-3 rounded-card bg-navy-950/85 px-4 py-3 backdrop-blur-sm">
                <div>
                  <p className="font-display text-base font-semibold text-white">
                    {site.fullName}
                  </p>
                  <p className="text-xs text-gold-400">{site.affiliation}</p>
                </div>
                <img
                  src={site.employerLogoOnDark}
                  alt=""
                  width={261}
                  height={107}
                  className="h-8 w-auto shrink-0"
                />
              </div>
            </div>
          </Reveal>

          <div className="lg:col-span-7">
            <Reveal>
              <p className="eyebrow">Sobre mí</p>
              <h2 className="mt-3 text-display text-navy-900">{about.headline}</h2>
              <div className="rule-gold mt-5" aria-hidden="true" />

              {about.bio.map((p, i) => (
                <p key={i} className="mt-5 text-lead text-ink-600">
                  {p}
                </p>
              ))}

              <blockquote className="mt-8 border-l-2 border-gold-500 pl-5">
                <Quote className="size-5 text-gold-700" aria-hidden="true" />
                <p className="mt-2 font-display text-title text-navy-900">{about.quote}</p>
              </blockquote>
            </Reveal>

            <Reveal delay={120} className="mt-10">
              <h3 className="sr-only">Mis compromisos contigo</h3>
              <ul className="grid gap-4 sm:grid-cols-2">
                {about.commitments.map((c) => {
                  const Icon = icons[c.icon];
                  return (
                    <li
                      key={c.id}
                      className="rounded-card bg-white p-5 shadow-card ring-1 ring-navy-900/5"
                    >
                      <span className="grid size-10 place-items-center rounded-pill bg-navy-900">
                        <Icon className="size-5 text-gold-400" strokeWidth={1.75} />
                      </span>
                      <p className="mt-4 font-semibold text-navy-900">{c.title}</p>
                      <p className="mt-1.5 text-sm leading-relaxed text-ink-500">{c.body}</p>
                    </li>
                  );
                })}
              </ul>
            </Reveal>

            <Reveal delay={200}>
              <Button
                as="a"
                href={waLink(
                  `Hola ${site.name}, leí tu página y quiero platicar contigo sobre comprar un auto.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                size="lg"
                variant="action"
                className="mt-8"
                onClick={() => track("cta_whatsapp", { source: "about" })}
              >
                <WhatsAppIcon className="size-5" />
                Platiquemos de tu próximo auto
              </Button>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
