/** POST /api/logout -> borra la cookie de sesión */
import { handle, json } from "./_lib/http.js";
import { clearedCookie } from "./_lib/auth.js";

export const POST = handle(async (request) =>
  json({ admin: false }, 200, { "set-cookie": clearedCookie(request) })
);
