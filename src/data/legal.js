import { site } from "./site";

/**
 * Textos legales.
 *
 * Gabriela es asesora de ventas de IM Motors (con permiso para usar su
 * nombre y logotipo), no es la propietaria de los vehículos ni de las marcas
 * de autos que aparecen. El deslinde lo deja claro sin afirmar nada que no sea.
 *
 * Esto es una redacción de trabajo, no asesoría legal: conviene que un
 * abogado la revise antes de publicar, sobre todo el aviso de privacidad.
 */
export const disclaimer =
  `${site.fullName} se desempeña como asesora de ventas en ${site.employer}. Las ` +
  "marcas y modelos de vehículos mencionados pertenecen a sus respectivos " +
  "titulares. La información publicada es de carácter informativo y no " +
  "constituye oferta vinculante. Precios, kilometraje, equipamiento, " +
  "disponibilidad y condiciones de garantía quedan sujetos a confirmación por " +
  "escrito antes de cualquier operación. El financiamiento está sujeto a " +
  "aprobación de la institución que otorga el crédito; enganche, plazo y " +
  "mensualidad dependen de tu perfil. Las placas de los vehículos se ocultan " +
  "en las fotografías por privacidad.";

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
  updated: "Diciembre 2026",
  body: [
    `Los datos personales que compartes en este sitio (nombre, número de WhatsApp ` +
      `y las preferencias que indiques) son recabados por ${site.fullName} y se ` +
      `utilizan con una sola finalidad: contactarte y dar seguimiento a tu ` +
      `solicitud de información sobre la compra de un vehículo.`,
    "No se venden, rentan ni comparten con terceros ajenos a la operación. " +
      `Cuando el trámite lo requiera, los datos indispensables se comparten con ` +
      `${site.employer} y con la institución de crédito que tú elijas.`,
    "Este sitio usa el Pixel de Meta (Facebook) para medir la efectividad de mis " +
      "anuncios. Mediante cookies, el pixel registra datos de navegación —por " +
      "ejemplo, que visitaste la página, que abriste la ficha de un auto o que " +
      "diste clic para escribirme— y Meta los trata conforme a su propia política " +
      "de privacidad. Desde este sitio no se envían a Meta tu nombre ni tu número. " +
      "Puedes limitar este uso desde la configuración de anuncios de tu cuenta de " +
      "Facebook o bloqueando las cookies de terceros en tu navegador.",
    `Puedes solicitar el acceso, rectificación, cancelación u oposición al uso de ` +
      `tus datos (derechos ARCO) ${canalArco}. Atenderé tu solicitud sin costo.`,
  ],
};
