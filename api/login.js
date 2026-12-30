/** POST /api/login { password } -> cookie de sesión */
import { handle, json, readJson, sleep, HttpError } from "./_lib/http.js";
import { checkPassword, isConfigured, sessionCookie } from "./_lib/auth.js";

export const POST = handle(async (request) => {
  if (!isConfigured()) throw new HttpError(503, "El panel aún no tiene contraseña configurada.");
  const { password } = (await readJson(request, 2_000)) ?? {};
  if (!checkPassword(password)) {
    await sleep(900); // frena a quien intente adivinar a fuerza de intentos
    throw new HttpError(401, "Contraseña incorrecta.");
  }
  return json({ admin: true }, 200, { "set-cookie": sessionCookie(request) });
});
