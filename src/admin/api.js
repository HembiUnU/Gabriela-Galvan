/** Llamadas del panel a /api. Los errores traen un mensaje listo para mostrar. */

async function call(path, { method = "GET", body } = {}) {
  let response;
  try {
    response = await fetch(path, {
      method,
      credentials: "same-origin",
      headers: { "x-gg-admin": "1", ...(body ? { "content-type": "application/json" } : {}) },
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw Object.assign(new Error("Sin conexión. Revisa tu internet e intenta de nuevo."), { status: 0 });
  }
  let data = null;
  try {
    data = await response.json();
  } catch {
    /* respuesta vacía */
  }
  if (!response.ok) {
    throw Object.assign(new Error(data?.error || `Algo falló (${response.status}).`), {
      status: response.status,
      details: data?.details,
    });
  }
  return data;
}

export const api = {
  session: () => call("/api/session"),
  login: (password) => call("/api/login", { method: "POST", body: { password } }),
  logout: () => call("/api/logout", { method: "POST" }),
  load: () => call("/api/autos?fresh=1"),
  save: (autos) => call("/api/autos", { method: "PUT", body: { autos } }),
  photo: (autoId, data) => call("/api/photo", { method: "POST", body: { autoId, data } }),
};
