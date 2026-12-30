/**
 * Sesión del panel: una sola contraseña (variable ADMIN_PASSWORD en Vercel)
 * y una cookie firmada que dura 30 días. Cambiar la contraseña cierra todas
 * las sesiones abiertas, porque la firma depende de ella.
 */
import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { HttpError } from "./http.js";

const COOKIE = "gg_admin";
const DAYS = 30;

export function isConfigured() {
  return Boolean(process.env.ADMIN_PASSWORD);
}

function key() {
  const password = process.env.ADMIN_PASSWORD;
  if (!password) throw new HttpError(503, "El panel aún no tiene contraseña configurada.");
  return createHash("sha256")
    .update(`gg-session:${process.env.SESSION_SECRET ?? ""}:${password}`)
    .digest();
}

const sign = (payload) => createHmac("sha256", key()).update(payload).digest("base64url");

function safeEqual(a, b) {
  const x = Buffer.from(a);
  const y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}

export function checkPassword(input) {
  const password = process.env.ADMIN_PASSWORD;
  if (!password || typeof input !== "string") return false;
  const a = createHash("sha256").update(input).digest();
  const b = createHash("sha256").update(password).digest();
  return timingSafeEqual(a, b);
}

function cookie(request, value, maxAge) {
  const secure = new URL(request.url).protocol === "https:" ? "; Secure" : "";
  return `${COOKIE}=${value}; Path=/api; HttpOnly; SameSite=Strict; Max-Age=${maxAge}${secure}`;
}

export function sessionCookie(request) {
  const exp = String(Date.now() + DAYS * 86_400_000);
  return cookie(request, `${exp}.${sign(exp)}`, DAYS * 86_400);
}

export function clearedCookie(request) {
  return cookie(request, "", 0);
}

export function isAdmin(request) {
  if (!isConfigured()) return false;
  const match = (request.headers.get("cookie") || "").match(/(?:^|;\s*)gg_admin=([^;]+)/);
  if (!match) return false;
  const [exp, sig] = match[1].split(".");
  if (!exp || !sig || !(Number(exp) > Date.now())) return false;
  return safeEqual(sign(exp), sig);
}

/**
 * Para todo lo que cambia datos. El encabezado propio impide que otra
 * página dispare la acción con un formulario (además de SameSite=Strict).
 */
export function requireAdmin(request) {
  if (request.headers.get("x-gg-admin") !== "1") throw new HttpError(403, "Solicitud no permitida.");
  if (!isAdmin(request)) throw new HttpError(401, "Tu sesión terminó. Vuelve a entrar.");
}
