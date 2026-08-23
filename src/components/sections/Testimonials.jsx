import { Quote } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Media } from "@/components/ui/Media";
import { publishedTestimonials } from "@/data/testimonials";

/**
 * Casos de éxito.
 *
 * Sin testimonios publicados la sección NO se renderiza: devuelve null y
 * desaparece del documento. Ni tarjetas vacías, ni citas de relleno, ni
 * ningún texto que explique por qué está vacía.
 *
 * Para activarla: pon `published: true` en al menos un testimonio real de
 * `data/testimonials.js` y monta <Testimonials /> en app/App.jsx.
 */
export function Testimonials() {
  if (publishedTestimonials.length === 0) return null;

  return (
    <section id="testimonios" className="section bg-surface">
      <div className="shell">
        <SectionHeading
          align="center"
          eyebrow="Casos de éxito"
          title="Lo que dicen quienes ya compraron"
          lead="Testimonios de clientes reales, publicados con su autorización."
        />

        <ul className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {publishedTestimonials.map((t, i) => (
            <Reveal as="li" key={t.id} delay={Math.min(i, 3) * 90} className="h-full">
              <figure className="flex h-full flex-col rounded-card bg-surface-alt p-6 ring-1 ring-navy-900/5">
                <Quote className="size-6 text-gold-400" aria-hidden="true" />
                <blockquote className="mt-4 flex-1 text-ink-600">
                  <p>“{t.quote}”</p>
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-hairline pt-5">
                  {t.photo && (
                    <Media
                      src={t.photo}
                      alt=""
                      className="size-10 shrink-0 rounded-pill"
                      imgClassName="object-cover"
                    />
                  )}
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-navy-900">
                      {t.author}
                    </p>
                    <p className="truncate text-xs text-ink-400">{t.context}</p>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
