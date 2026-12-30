/**
 * Dónde viven los autos y sus fotos.
 *
 * En Vercel: Vercel Blob (necesita BLOB_READ_WRITE_TOKEN, que Vercel agrega
 * solo al conectar un almacén Blob al proyecto).
 * En tu computadora, sin token: la carpeta .data/blob (no se sube a git).
 *
 *   data/autos.json            inventario vigente
 *   data/respaldos/*.json      copia de cada guardado (se conservan 30)
 *   autos/<id>/*.jpg           fotos subidas desde el panel
 */
import { put, del, list, get } from "@vercel/blob";
import { promises as fs } from "node:fs";
import path from "node:path";
import { HttpError } from "./http.js";

const DATA = "data/autos.json";
const BACKUPS = "data/respaldos/";
const KEEP_BACKUPS = 30;
const LOCAL_DIR = path.resolve(process.cwd(), ".data", "blob");

const useBlob = () => Boolean(process.env.BLOB_READ_WRITE_TOKEN);

function ensureStorage() {
  if (!useBlob() && process.env.VERCEL) {
    throw new HttpError(503, "Falta conectar el almacenamiento (Vercel Blob) al proyecto.");
  }
}

export function storageReady() {
  return useBlob() || !process.env.VERCEL;
}

/* ---------- almacén local (solo desarrollo) ---------- */

function localPath(rel) {
  const file = path.resolve(LOCAL_DIR, rel);
  if (!file.startsWith(LOCAL_DIR + path.sep)) throw new HttpError(400, "Ruta no válida.");
  return file;
}

async function localWrite(rel, data) {
  const file = localPath(rel);
  await fs.mkdir(path.dirname(file), { recursive: true });
  await fs.writeFile(file, data);
}

async function localList(prefix) {
  const out = [];
  async function walk(dir) {
    let entries = [];
    try {
      entries = await fs.readdir(dir, { withFileTypes: true });
    } catch {
      return;
    }
    for (const e of entries) {
      const full = path.join(dir, e.name);
      if (e.isDirectory()) await walk(full);
      else {
        const rel = path.relative(LOCAL_DIR, full).split(path.sep).join("/");
        const stat = await fs.stat(full);
        out.push({ pathname: rel, url: `/api/local-blob/${rel}`, uploadedAt: stat.mtime });
      }
    }
  }
  await walk(localPath(prefix.replace(/\/$/, "")));
  return out;
}

export async function readLocalBlob(rel) {
  return fs.readFile(localPath(rel));
}

/* ---------- operaciones ---------- */

async function listAll(prefix) {
  if (!useBlob()) return localList(prefix);
  const blobs = [];
  let cursor;
  do {
    const page = await list({ prefix, cursor, limit: 1000 });
    blobs.push(...page.blobs);
    cursor = page.hasMore ? page.cursor : undefined;
  } while (cursor);
  return blobs;
}

async function removeAll(blobs) {
  if (blobs.length === 0) return;
  if (useBlob()) {
    for (let i = 0; i < blobs.length; i += 100) await del(blobs.slice(i, i + 100).map((b) => b.url));
  } else {
    await Promise.all(blobs.map((b) => fs.rm(localPath(b.pathname), { force: true })));
  }
}

/** Inventario guardado, o null si el panel nunca ha guardado. */
export async function readAutos() {
  ensureStorage();
  if (useBlob()) {
    // useCache:false lee directo del origen: un cambio recién guardado se ve ya.
    const result = await get(DATA, { access: "public", useCache: false });
    if (!result || result.statusCode !== 200) return null;
    return JSON.parse(await new Response(result.stream).text());
  }
  try {
    return JSON.parse(await fs.readFile(localPath(DATA), "utf8"));
  } catch (error) {
    if (error.code === "ENOENT") return null;
    throw error;
  }
}

export async function writeAutos(doc) {
  ensureStorage();
  const body = JSON.stringify(doc);
  const stamp = doc.updatedAt.replace(/[:.]/g, "-");
  if (useBlob()) {
    await put(DATA, body, {
      access: "public",
      addRandomSuffix: false,
      allowOverwrite: true,
      contentType: "application/json",
      cacheControlMaxAge: 60,
    });
    await put(`${BACKUPS}autos-${stamp}.json`, body, {
      access: "public",
      addRandomSuffix: true,
      contentType: "application/json",
    });
  } else {
    await localWrite(DATA, body);
    await localWrite(`${BACKUPS}autos-${stamp}.json`, body);
  }

  const backups = (await listAll(BACKUPS)).sort((a, b) => new Date(b.uploadedAt) - new Date(a.uploadedAt));
  await removeAll(backups.slice(KEEP_BACKUPS));
}

/** Guarda una foto ya reducida (JPEG) y devuelve su URL pública. */
export async function savePhoto(buffer, autoId) {
  ensureStorage();
  const name = `autos/${autoId}/${Date.now().toString(36)}`;
  if (useBlob()) {
    const blob = await put(`${name}.jpg`, buffer, {
      access: "public",
      addRandomSuffix: true,
      contentType: "image/jpeg",
      cacheControlMaxAge: 31_536_000,
    });
    return blob.url;
  }
  const rel = `${name}-${Math.random().toString(36).slice(2, 8)}.jpg`;
  await localWrite(rel, buffer);
  return `/api/local-blob/${rel}`;
}

/**
 * Borra fotos subidas que ya ningún auto usa. Respeta la última hora para
 * no tocar fotos recién subidas en un auto que todavía se está editando.
 */
export async function cleanupPhotos(referenced, graceMs = 3_600_000) {
  const cutoff = Date.now() - graceMs;
  const orphans = (await listAll("autos/")).filter(
    (b) => !referenced.has(b.url) && new Date(b.uploadedAt).getTime() < cutoff
  );
  await removeAll(orphans);
  return orphans.length;
}
