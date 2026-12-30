/** GET /api/session -> ¿hay sesión? ¿está configurado el panel? */
import { handle, json } from "./_lib/http.js";
import { isAdmin, isConfigured } from "./_lib/auth.js";
import { storageReady } from "./_lib/store.js";

export const GET = handle(async (request) =>
  json({ admin: isAdmin(request), configured: isConfigured(), storage: storageReady() })
);
