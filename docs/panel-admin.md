# Panel de autos (/admin)

Gabriela entra a `https://gabriela-galvan.vercel.app/admin` con una contraseña y desde ahí agrega, edita, ordena, marca como apartado/vendido o elimina autos. Cada cambio se publica al guardar; la página pública lo muestra en un minuto como máximo.

## Cómo funciona

| Pieza | Dónde |
|---|---|
| Pantallas del panel | `admin.html` + `src/admin/` |
| API (sesión, autos, fotos) | `api/*.js` (funciones de Vercel) |
| Reglas de un auto (las usan panel y API) | `src/lib/autoSchema.js` |
| Datos y fotos | Vercel Blob: `data/autos.json`, `data/respaldos/`, `autos/<id>/` |
| Lista inicial / respaldo si la API falla | `src/data/autos.js` (`seedAutos`) |

- Mientras el panel no haya guardado nada, la página usa la lista inicial. El primer guardado copia esa lista a Blob y desde ahí manda el panel.
- Cada guardado deja una copia en `data/respaldos/` (se conservan las últimas 30). Para volver atrás, se copia un respaldo encima de `data/autos.json` desde el panel de Blob en Vercel.
- Las fotos se reducen a 1280 px en el teléfono antes de subir (y pierden los datos GPS). Las que ningún auto usa se borran solas al guardar, pasada una hora.
- La herramienta "Tapar placa" pixela la zona marcada y sube la foto corregida.

## Activarlo en Vercel (una sola vez)

1. **Storage → Create → Blob**, con acceso **público**, y conectarlo al proyecto `gabriela-galvan` (Vercel agrega solo `BLOB_READ_WRITE_TOKEN`).
2. **Settings → Environment Variables**: crear `ADMIN_PASSWORD` con la contraseña que usará Gabriela (larga: 12+ caracteres). Marcar Production y Preview.
3. Volver a desplegar (Redeploy) para que tome las variables.

Cambiar `ADMIN_PASSWORD` y redesplegar cierra todas las sesiones abiertas.

## Probar en tu computadora

1. Crear `.env.local` con `ADMIN_PASSWORD=lo-que-quieras` (no se sube a git).
2. `npm run dev` y abrir `http://localhost:5173/admin.html`.

Sin `BLOB_READ_WRITE_TOKEN`, todo se guarda en la carpeta `.data/` (tampoco se sube a git). Para empezar de cero, borra `.data/`.
