import { useState } from "react";
import { site } from "@/data/site";
import {
  paymentOptions,
  budgetOptions,
  scheduleOptions,
  labelOf,
} from "@/data/leadForm";
import { waLink } from "@/lib/whatsapp";
import { track } from "@/lib/analytics";

const empty = {
  nombre: "",
  whatsapp: "",
  auto: "",
  pago: "",
  presupuesto: "",
  horario: "",
  consent: false,
};

function validate(values) {
  const errors = {};
  if (values.nombre.trim().length < 2) {
    errors.nombre = "Escribe tu nombre para saber cómo dirigirme a ti.";
  }
  const digits = values.whatsapp.replace(/\D/g, "");
  if (digits.length < 10) {
    errors.whatsapp = "Necesito los 10 dígitos de tu número de celular.";
  } else if (digits.length > 13) {
    errors.whatsapp = "Revisa el número, tiene dígitos de más.";
  }
  if (!values.auto) errors.auto = "Elige un auto. Si aún no decides, marca la última opción.";
  if (!values.pago) errors.pago = "Elige una opción. Si no sabes, marca “Todavía no lo sé”.";
  if (!values.horario) errors.horario = "Dime cuándo te acomoda que te contacte.";
  if (!values.consent) errors.consent = "Necesito tu autorización para poder contactarte.";
  return errors;
}

/** Arma el mensaje que Gabriela recibe: ordenado y listo para responder. */
function buildMessage(v, autoOptions) {
  return [
    `Hola ${site.name}, vi tu página y quiero información sobre un auto.`,
    "",
    `*Nombre:* ${v.nombre.trim()}`,
    `*Número de celular:* ${v.whatsapp.trim()}`,
    `*Auto de interés:* ${labelOf(autoOptions, v.auto)}`,
    `*Forma de pago:* ${labelOf(paymentOptions, v.pago)}`,
    v.presupuesto ? `*Presupuesto:* ${labelOf(budgetOptions, v.presupuesto)}` : null,
    `*Mejor horario:* ${labelOf(scheduleOptions, v.horario)}`,
  ]
    .filter((l) => l !== null)
    .join("\n");
}

export function useLeadForm(autoOptions) {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(null); // { url, opened }

  function setField(name, value) {
    setValues((v) => ({ ...v, [name]: value }));
    // Limpia el error en cuanto se corrige: castigar mientras se escribe molesta
    setErrors((e) => (e[name] ? { ...e, [name]: undefined } : e));
  }

  function onSubmit(e) {
    e.preventDefault();
    const found = validate(values);
    if (Object.values(found).some(Boolean)) {
      setErrors(found);
      // Lleva el foco al primer campo con problema
      const first = Object.keys(found).find((k) => found[k]);
      document.querySelector(`[name="${first}"]`)?.focus();
      return;
    }

    const url = waLink(buildMessage(values, autoOptions));
    track("lead_submit", {
      auto: values.auto,
      pago: values.pago,
      presupuesto: values.presupuesto || "sin-definir",
      horario: values.horario,
    });

    /* WhatsApp se abre desde el gesto del usuario, así que el navegador suele
       permitirlo. Si aun así lo bloquea, `opened` queda en false y la
       confirmación muestra el enlace para abrirlo a mano. */
    const win = window.open(url, "_blank", "noopener,noreferrer");
    setSent({ url, opened: Boolean(win) });
  }

  function reset() {
    setValues(empty);
    setErrors({});
    setSent(null);
  }

  return { values, errors, sent, setField, onSubmit, reset };
}
