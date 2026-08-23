import { Check } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { process } from "@/data/process";
import { CreditSelector } from "./CreditSelector";

export function Process() {
  return (
    <section id="asesoria" className="section bg-brand-gradient">
      <div className="shell">
        <SectionHeading
          dark
          align="center"
          eyebrow="Cómo trabajamos"
          title="De la primera pregunta a las llaves en tu mano"
          lead="Cuatro pasos. Te digo qué pasa en cada uno y con qué sales, para que sepas siempre en qué punto vas."
        />

        {/* Línea de tiempo: vertical en móvil, horizontal en desktop */}
        <ol className="mt-14 grid gap-8 lg:grid-cols-4 lg:gap-6">
          {process.map((s, i) => (
            <Reveal as="li" key={s.id} delay={i * 90} className="relative">
              {/* Conector: solo entre pasos, nunca después del último */}
              {i < process.length - 1 && (
                <span
                  className="absolute left-5 top-12 h-[calc(100%+2rem)] w-px bg-linear-to-b from-gold-400/40 to-transparent lg:left-12 lg:top-5 lg:h-px lg:w-[calc(100%-1rem)] lg:bg-linear-to-r"
                  aria-hidden="true"
                />
              )}

              <div className="relative flex items-start gap-4 lg:block">
                <span className="grid size-10 shrink-0 place-items-center rounded-pill bg-gold-400 font-display text-lg font-semibold text-navy-900">
                  {s.step}
                </span>

                <div className="lg:mt-6">
                  <p className="text-eyebrow font-semibold uppercase text-gold-400">
                    {s.duration}
                  </p>
                  <h3 className="mt-2 text-lg font-display font-semibold text-white">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-navy-200">{s.body}</p>

                  <p className="mt-4 flex items-start gap-2 border-t border-white/10 pt-4 text-sm text-white/90">
                    <Check
                      className="mt-0.5 size-4 shrink-0 text-emerald-400"
                      strokeWidth={2.5}
                    />
                    <span>{s.deliverable}</span>
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </ol>

        <CreditSelector />
      </div>
    </section>
  );
}
