import { CheckCircle2, ExternalLink, ShieldCheck, MapPin, Clock } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Field } from "@/components/ui/Field";
import { Reveal } from "@/components/ui/Reveal";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { useLeadForm } from "@/hooks/useLeadForm";
import { useMemo } from "react";
import { buildAutoOptions, paymentOptions, budgetOptions, scheduleOptions } from "@/data/leadForm";
import { useAutos } from "@/context/AutosContext";
import { site } from "@/data/site";
import { formatPhone } from "@/lib/whatsapp";
import { track } from "@/lib/analytics";

export function LeadForm() {
  const { autos } = useAutos();
  const autoOptions = useMemo(() => buildAutoOptions(autos), [autos]);
  const { values, errors, sent, setField, onSubmit, reset } = useLeadForm(autoOptions);

  return (
    <section id="contacto" className="section bg-surface-alt">
      <div className="shell">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <p className="eyebrow">Contacto</p>
            <h2 className="mt-3 text-display text-navy-900">
              Cuéntame qué buscas y te respondo hoy
            </h2>
            <div className="rule-gold mt-5" aria-hidden="true" />
            <p className="mt-5 text-lead text-ink-500">
              Son pocos datos. Con eso llego a la conversación sabiendo qué
              mostrarte, en lugar de hacerte repetir todo desde cero.
            </p>

            <dl className="mt-8 space-y-5 text-sm">
              <div>
                <dt className="font-semibold text-navy-900">WhatsApp</dt>
                <dd className="tnum text-ink-500">{formatPhone()}</dd>
              </div>
              <div>
                <dt className="flex items-center gap-1.5 font-semibold text-navy-900">
                  <MapPin className="size-4 text-gold-700" aria-hidden="true" />
                  {site.location.name}
                </dt>
                <dd className="mt-1 text-ink-500">
                  {site.location.street}, {site.location.city} {site.location.zip}
                </dd>
                <dd className="mt-2">
                  <a
                    href={site.location.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => track("open_map", { source: "contacto" })}
                    className="inline-flex items-center gap-1.5 font-semibold text-blue-600 underline underline-offset-2 hocus:text-blue-700"
                  >
                    Cómo llegar en Google Maps
                    <ExternalLink className="size-3.5" aria-hidden="true" />
                  </a>
                </dd>
              </div>
              <div>
                <dt className="flex items-center gap-1.5 font-semibold text-navy-900">
                  <Clock className="size-4 text-gold-700" aria-hidden="true" />
                  Horario de la agencia
                </dt>
                {site.schedule.map((s) => (
                  <dd key={s.days} className="tnum mt-1 flex justify-between gap-4 text-ink-500 sm:max-w-xs">
                    <span>{s.days}</span>
                    <span>{s.time}</span>
                  </dd>
                ))}
              </div>
            </dl>

            <p className="mt-8 flex items-start gap-2 text-sm text-ink-400">
              <ShieldCheck className="mt-0.5 size-4 shrink-0 text-gold-700" />
              Tus datos se usan solo para contactarte. No los comparto con nadie
              ajeno a tu trámite.
            </p>
          </Reveal>

          <Reveal delay={100} className="lg:col-span-7">
            <div className="rounded-panel bg-white p-6 shadow-card ring-1 ring-navy-900/5 sm:p-8">
              {/* aria-live anuncia la confirmación al lector de pantalla sin recargar */}
              <div aria-live="polite">
                {sent ? (
                  <div className="py-6 text-center">
                    <span className="mx-auto grid size-14 place-items-center rounded-pill bg-emerald-50">
                      <CheckCircle2
                        className="size-8 text-emerald-600"
                        strokeWidth={1.5}
                      />
                    </span>
                    <h3 className="mt-5 text-title text-navy-900">
                      {sent.opened ? "Listo, abrí tu WhatsApp" : "Ya casi"}
                    </h3>
                    <p className="mx-auto mt-3 max-w-content text-ink-500">
                      {sent.opened
                        ? "Tu mensaje quedó escrito con tus datos. Solo tienes que darle enviar para que me llegue."
                        : "Tu navegador bloqueó la ventana emergente. Abre el chat con el botón de abajo: el mensaje ya va armado."}
                    </p>

                    <div className="mt-7 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
                      <Button
                        as="a"
                        href={sent.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        size="lg"
                        variant="action"
                      >
                        <WhatsAppIcon className="size-5" />
                        {sent.opened ? "Volver a abrir el chat" : "Abrir WhatsApp"}
                        <ExternalLink className="size-4" />
                      </Button>
                      <Button size="lg" variant="ghost" onClick={reset}>
                        Enviar otra solicitud
                      </Button>
                    </div>
                  </div>
                ) : null}
              </div>

              {!sent && (
                <form onSubmit={onSubmit} noValidate>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field label="Tu nombre" required error={errors.nombre}>
                      {(props) => (
                        <input
                          {...props}
                          name="nombre"
                          type="text"
                          autoComplete="given-name"
                          placeholder="María Fernanda"
                          value={values.nombre}
                          onChange={(e) => setField("nombre", e.target.value)}
                        />
                      )}
                    </Field>

                    <Field
                      label="Tu Número de celular"
                      required
                      error={errors.whatsapp}
                      hint="A 10 dígitos, con lada"
                    >
                      {(props) => (
                        <input
                          {...props}
                          name="whatsapp"
                          type="tel"
                          inputMode="tel"
                          autoComplete="tel"
                          placeholder="998 123 4567"
                          value={values.whatsapp}
                          onChange={(e) => setField("whatsapp", e.target.value)}
                        />
                      )}
                    </Field>

                    <Field
                      label="¿Qué auto te interesa?"
                      required
                      error={errors.auto}
                      className="sm:col-span-2"
                    >
                      {(props) => (
                        <select
                          {...props}
                          name="auto"
                          value={values.auto}
                          onChange={(e) => setField("auto", e.target.value)}
                        >
                          <option value="">Elige un auto</option>
                          {autoOptions.map((o) => (
                            <option key={o.value} value={o.value}>
                              {o.label}
                            </option>
                          ))}
                        </select>
                      )}
                    </Field>

                    <Field label="¿Cómo lo pagarías?" required error={errors.pago}>
                      {(props) => (
                        <select
                          {...props}
                          name="pago"
                          value={values.pago}
                          onChange={(e) => setField("pago", e.target.value)}
                        >
                          <option value="">Elige una opción</option>
                          {paymentOptions.map((o) => (
                            <option key={o.value} value={o.value}>
                              {o.label}
                            </option>
                          ))}
                        </select>
                      )}
                    </Field>

                    <Field label="Presupuesto aproximado" hint="Opcional">
                      {(props) => (
                        <select
                          {...props}
                          name="presupuesto"
                          value={values.presupuesto}
                          onChange={(e) => setField("presupuesto", e.target.value)}
                        >
                          <option value="">Prefiero no decirlo aún</option>
                          {budgetOptions.map((o) => (
                            <option key={o.value} value={o.value}>
                              {o.label}
                            </option>
                          ))}
                        </select>
                      )}
                    </Field>

                    <Field
                      label="¿Cuándo te contacto?"
                      required
                      error={errors.horario}
                      className="sm:col-span-2"
                    >
                      {(props) => (
                        <select
                          {...props}
                          name="horario"
                          value={values.horario}
                          onChange={(e) => setField("horario", e.target.value)}
                        >
                          <option value="">Elige un horario</option>
                          {scheduleOptions.map((o) => (
                            <option key={o.value} value={o.value}>
                              {o.label}
                            </option>
                          ))}
                        </select>
                      )}
                    </Field>
                  </div>

                  <div className="mt-6">
                    <label className="flex items-start gap-3 text-sm text-ink-500">
                      <input
                        name="consent"
                        type="checkbox"
                        checked={values.consent}
                        onChange={(e) => setField("consent", e.target.checked)}
                        aria-invalid={errors.consent ? true : undefined}
                        aria-describedby={errors.consent ? "consent-error" : undefined}
                        className="mt-0.5 size-4 shrink-0 rounded-sm border-navy-900/25 text-emerald-600 focus:ring-2 focus:ring-gold-500/60"
                      />
                      <span>
                        Autorizo que se usen mis datos para contactarme, conforme
                        al{" "}
                        <a
                          href="#privacidad"
                          className="font-semibold text-navy-900 underline underline-offset-2 hocus:text-gold-700"
                        >
                          aviso de privacidad
                        </a>
                        .
                      </span>
                    </label>
                    {errors.consent && (
                      <p
                        id="consent-error"
                        role="alert"
                        className="mt-1.5 text-sm text-danger"
                      >
                        {errors.consent}
                      </p>
                    )}
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    variant="action"
                    className="mt-7 w-full"
                  >
                    <WhatsAppIcon className="size-5" />
                    Enviar por WhatsApp
                  </Button>

                  <p className="mt-3 text-center text-xs text-ink-400">
                    Se abre tu WhatsApp con el mensaje ya escrito. Tú decides si
                    lo envías.
                  </p>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
