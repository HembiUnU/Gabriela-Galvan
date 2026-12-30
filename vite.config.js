import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath, URL } from "node:url";

/**
 * En desarrollo (`npm run dev`) sirve las funciones de /api igual que Vercel,
 * para probar el panel sin desplegar. Sin BLOB_READ_WRITE_TOKEN guarda todo
 * en .data/blob. La contraseña local va en .env.local (ADMIN_PASSWORD=...).
 */
function apiDev() {
  return {
    name: "api-dev",
    apply: "serve",
    configureServer(server) {
      const env = loadEnv("development", process.cwd(), "");
      for (const k of ["ADMIN_PASSWORD", "SESSION_SECRET", "BLOB_READ_WRITE_TOKEN"]) {
        if (env[k] && !process.env[k]) process.env[k] = env[k];
      }

      server.middlewares.use(async (req, res, next) => {
        const url = new URL(req.url, `http://${req.headers.host}`);
        if (!url.pathname.startsWith("/api/")) return next();

        try {
          if (url.pathname.startsWith("/api/local-blob/")) {
            const { readLocalBlob } = await server.ssrLoadModule("/api/_lib/store.js");
            const rel = decodeURIComponent(url.pathname.slice("/api/local-blob/".length));
            const data = await readLocalBlob(rel).catch(() => null);
            res.statusCode = data ? 200 : 404;
            res.setHeader("content-type", rel.endsWith(".json") ? "application/json" : "image/jpeg");
            return res.end(data ?? "");
          }

          const name = url.pathname.slice(5).split("/")[0];
          if (!/^[a-z-]+$/.test(name)) return next();
          const mod = await server.ssrLoadModule(`/api/${name}.js`);
          const fn = mod[req.method];
          if (!fn) {
            res.statusCode = 405;
            return res.end();
          }

          const chunks = [];
          for await (const chunk of req) chunks.push(chunk);
          const headers = new Headers();
          for (const [k, v] of Object.entries(req.headers)) {
            if (typeof v === "string") headers.set(k, v);
          }
          const hasBody = !["GET", "HEAD"].includes(req.method);
          const response = await fn(
            new Request(url, { method: req.method, headers, body: hasBody ? Buffer.concat(chunks) : undefined })
          );
          res.statusCode = response.status;
          response.headers.forEach((value, key) => res.setHeader(key, value));
          res.end(Buffer.from(await response.arrayBuffer()));
        } catch (error) {
          console.error(error);
          res.statusCode = 500;
          res.end(JSON.stringify({ error: String(error?.message ?? error) }));
        }
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), apiDev()],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  build: {
    // Las fotos dominan el peso: no inlinear nada pesado.
    assetsInlineLimit: 2048,
    rollupOptions: {
      input: {
        main: fileURLToPath(new URL("./index.html", import.meta.url)),
        admin: fileURLToPath(new URL("./admin.html", import.meta.url)),
      },
    },
  },
});
