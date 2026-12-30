/**
 * GET  /api/autos          inventario para la página (cacheado 1 min en la CDN)
 * GET  /api/autos?fresh=1  inventario sin caché, solo con sesión de admin
 * PUT  /api/autos          guarda la lista completa (admin)
 */
import { handle, json, readJson, HttpError } from "./_lib/http.js";
import { isAdmin, requireAdmin } from "./_lib/auth.js";
import { readAutos, writeAutos, cleanupPhotos } from "./_lib/store.js";
import { checkAutos } from "../src/lib/autoSchema.js";

export const GET = handle(async (request) => {
  const fresh = new URL(request.url).searchParams.has("fresh");
  if (fresh && !isAdmin(request)) throw new HttpError(401, "Tu sesión terminó. Vuelve a entrar.");

  const doc = await readAutos();
  const body = { autos: doc?.autos ?? null, updatedAt: doc?.updatedAt ?? null };
  return json(
    body,
    200,
    fresh ? {} : { "cache-control": "public, max-age=0, s-maxage=60, stale-while-revalidate=86400" }
  );
});

export const PUT = handle(async (request) => {
  requireAdmin(request);
  const input = await readJson(request, 1_000_000);
  const { autos, errors } = checkAutos(input?.autos);
  if (errors.length) return json({ error: "Hay datos por corregir.", details: errors }, 422);

  const doc = { version: 1, updatedAt: new Date().toISOString(), autos };
  await writeAutos(doc);

  try {
    const used = new Set(autos.flatMap((a) => [...a.photos, a.cover].filter(Boolean)));
    await cleanupPhotos(used);
  } catch (error) {
    console.error("No se pudieron limpiar fotos sin uso", error);
  }
  return json(doc);
});
