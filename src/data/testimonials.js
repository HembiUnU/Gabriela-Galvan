/**
 * Testimonios — SECCIÓN NO MONTADA.
 *
 * <Testimonials /> está fuera de app/App.jsx: sin reseñas reales, la sección
 * no aparece en la página. Los tres registros de abajo son plantillas para
 * que Gabriela solo sustituya el contenido cuando tenga clientes.
 *
 * Para activar: cambia `published` a true en los testimonios reales y vuelve
 * a importar <Testimonials /> en App.jsx, entre <Process /> y <LeadForm />.
 *
 * Al llenarlos: pide autorización para usar el nombre. Si no la dan, usa
 * nombre de pila e inicial ("Mariana R."), que es igual de creíble. No
 * publiques reseñas que no existan: es lo único de este sitio que, si se
 * descubre, destruye la confianza en lugar de solo no construirla.
 *
 * @typedef {Object} Testimonial
 * @property {string}  id
 * @property {boolean} published
 * @property {string}  quote     enfocado en trato, rapidez y acompañamiento
 * @property {string}  author
 * @property {string}  context   crédito usado y perfil, da verosimilitud
 * @property {?string} photo
 */

/** @type {Testimonial[]} */
export const testimonials = [
  {
    id: "t1",
    published: false,
    quote:
      "Era mi primera casa y no entendía nada del crédito. Me explicó todo sin prisa y me dijo qué me convenía, no lo que le convenía a ella.",
    author: "Nombre A.",
    context: "Compró con Infonavit · Cancún",
    photo: null,
  },
  {
    id: "t2",
    published: false,
    quote:
      "Lo que más valoro es que contestaba el mismo día. En otros lugares me dejaron en visto una semana.",
    author: "Nombre B.",
    context: "Compró con crédito bancario · Cancún",
    photo: null,
  },
  {
    id: "t3",
    published: false,
    quote:
      "Me acompañó a la notaría y revisó la escritura conmigo antes de firmar. No tenía por qué hacerlo y lo hizo.",
    author: "Nombre C.",
    context: "Compró con Fovissste · Cancún",
    photo: null,
  },
];

/** Solo los reales llegan a la página. */
export const publishedTestimonials = testimonials.filter((t) => t.published);
