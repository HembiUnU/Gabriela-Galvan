/**
 * POST /api/photo { autoId, data } -> { url }
 * `data` es un JPEG en base64 que el panel ya redujo a 1280 px en el
 * teléfono, así que pesa unos cientos de KB.
 */
import { handle, json, readJson, HttpError } from "./_lib/http.js";
import { requireAdmin } from "./_lib/auth.js";
import { savePhoto } from "./_lib/store.js";
import { slugify } from "../src/lib/autoSchema.js";

const MAX_BYTES = 3_000_000;

export const POST = handle(async (request) => {
  requireAdmin(request);
  const { autoId, data } = (await readJson(request, 4_200_000)) ?? {};
  if (typeof data !== "string") throw new HttpError(400, "No llegó la foto.");

  const buffer = Buffer.from(data, "base64");
  const isJpeg = buffer.length > 3 && buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff;
  if (!isJpeg) throw new HttpError(415, "La foto debe ser JPEG.");
  if (buffer.length > MAX_BYTES) throw new HttpError(413, "La foto pesa demasiado.");

  const folder = slugify(autoId) || "sin-nombre";
  const url = await savePhoto(buffer, folder);
  return json({ url });
});
