/**
 * Contenido de la sección #sobre-mi.
 * Es el bloque que carga el peso de la conversión: sin marca prestada ni
 * trayectoria larga, la razón para escribirle es ella.
 */
export const about = {
  photo: "/gabriela.jpeg",
  photoAlt: "Gabriela Galván Rodríguez, asesora inmobiliaria en Cancún",

  headline: "Te acompaño de inicio a fin",

  /* TODO: revisar con Gabriela. Debe sonar a ella, no a agencia. */
  bio: [
    "Soy Gabriela Galván Rodríguez, asesora de ventas en Cancún. Mi trabajo no " +
      "es venderte un departamento: es que entiendas exactamente qué estás " +
      "comprando, con cuánto te alcanza y qué sigue después de firmar.",
    "Comprar casa por primera vez da nervios, y con razón. Por eso trabajo con " +
      "una regla simple: nada de letras chiquitas ni costos ocultos. Si algo no " +
      "te conviene, te lo digo aunque signifique que no cierre la venta.",
  ],

  /** Los cuatro compromisos. Son promesas de servicio, no credenciales. */
  commitments: [
    {
      id: "directo",
      icon: "handshake",
      title: "Trato directo, sin intermediarios",
      body:
        "Trabajo directamente con la desarrolladora. La información que te doy " +
        "es la de origen, no una versión de tercera mano.",
    },
    {
      id: "creditos",
      icon: "file-check",
      title: "Gestión integral de tu crédito",
      body:
        "Reviso tu precalificación, te digo con cuánto cuentas realmente y armo " +
        "el expediente contigo. Sin cobrarte por el trámite.",
    },
    {
      id: "respuesta",
      icon: "clock",
      title: "Respuesta rápida",
      body:
        "Contesto en cualquier horario del día. Si estoy en una visita, te " +
        "aviso a qué hora te marco.",
    },
  ],
};
