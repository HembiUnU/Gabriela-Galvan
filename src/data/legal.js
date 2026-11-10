import { site } from "./site";

/**
 * Textos legales.
 *
 * NOTA — "asesora independiente": no se usa esa palabra a propósito.
 * Gabriela es asesora de ventas de la desarrolladora, no bróker independiente.
 * Declararse independiente sería inexacto y contradice lo que un comprador
 * verifica en la primera llamada. El texto de abajo cubre lo mismo que pedías
 * —que no es titular de las marcas— sin afirmar algo que no es.
 *
 * Esto es una redacción de trabajo, no asesoría legal: conviene que un
 * abogado la revise antes de publicar, sobre todo el aviso de privacidad.
 */
export const disclaimer =
  `${site.fullName} se desempeña como asesora de ventas y no es propietaria ni ` +
  "titular de las marcas, desarrollos o inmuebles mencionados en este sitio, que " +
  "pertenecen a sus respectivos titulares. La información aquí publicada es de " +
  "carácter informativo, no constituye oferta vinculante y puede modificarse sin " +
  "previo aviso. Precios, disponibilidad, superficies, acabados y amenidades " +
  "quedan sujetos a confirmación por escrito con la desarrolladora antes de " +
  "cualquier operación. Las imágenes pueden ser ilustrativas.";

/*
 * Canal para ejercer derechos ARCO. Si `site.email` no es una dirección
 * válida, se ofrece solo WhatsApp: mejor una vía que funcione que dos
 * donde una rebota.
 */
const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(site.email ?? "");
const canalArco = emailValido
  ? `escribiendo a ${site.email} o por WhatsApp al ${site.phone}`
  : `escribiéndome por WhatsApp al ${site.phone}`;

export const privacy = {
  title: "Aviso de privacidad simplificado",
  updated: "Agosto 2026",
  body: [
    `Los datos personales que compartes en este sitio (nombre, número de WhatsApp ` +
      `y las preferencias que indiques) son recabados por ${site.fullName} y se ` +
      `utilizan con una sola finalidad: contactarte y dar seguimiento a tu ` +
      `solicitud de información inmobiliaria.`,
    "No se venden, rentan ni comparten con terceros ajenos a la operación. " +
      "Cuando el trámite lo requiera, los datos indispensables se comparten con " +
      "la desarrolladora y con la institución de crédito que tú elijas.",
    `Puedes solicitar el acceso, rectificación, cancelación u oposición al uso de ` +
      `tus datos (derechos ARCO) ${canalArco}. Atenderemos tu solicitud sin costo.`,
  ],
};
