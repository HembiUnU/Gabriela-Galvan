/** Utilidades de respuesta para las funciones de /api (formato Web: Request -> Response). */

export class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

export function json(data, status = 200, headers = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
      ...headers,
    },
  });
}

export async function readJson(request, maxBytes) {
  const declared = Number(request.headers.get("content-length") || 0);
  if (declared > maxBytes) throw new HttpError(413, "El envío es demasiado grande.");
  const body = await request.text();
  if (body.length > maxBytes) throw new HttpError(413, "El envío es demasiado grande.");
  try {
    return JSON.parse(body);
  } catch {
    throw new HttpError(400, "Los datos no llegaron bien. Intenta de nuevo.");
  }
}

/** Envuelve un manejador: los errores salen como JSON con mensaje legible. */
export function handle(fn) {
  return async (request) => {
    try {
      return await fn(request);
    } catch (error) {
      if (error instanceof HttpError) return json({ error: error.message }, error.status);
      console.error(error);
      return json({ error: "Algo falló en el servidor. Intenta de nuevo en un momento." }, 500);
    }
  };
}

export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
