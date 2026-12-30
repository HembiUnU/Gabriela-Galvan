import { createContext, useContext, useEffect, useState } from "react";
import { seedAutos, normalizeAuto } from "@/data/autos";

/**
 * Inventario vivo: lo que Gabriela guardó en el panel (/api/autos).
 * Si la API no responde o el panel nunca ha guardado, se usa la lista
 * inicial de data/autos.js para que la página nunca quede vacía.
 */
const AutosContext = createContext({ status: "loading", autos: [] });

const fallback = () => seedAutos.map(normalizeAuto);

export function AutosProvider({ children }) {
  const [state, setState] = useState({ status: "loading", autos: [] });

  useEffect(() => {
    let cancelled = false;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 8000); // sin respuesta en 8 s: lista inicial

    fetch("/api/autos", { signal: controller.signal, headers: { accept: "application/json" } })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((data) => {
        if (cancelled) return;
        const list = Array.isArray(data?.autos) ? data.autos.map(normalizeAuto) : fallback();
        setState({ status: "ready", autos: list });
      })
      .catch(() => {
        if (!cancelled) setState({ status: "ready", autos: fallback() });
      })
      .finally(() => clearTimeout(timer));

    return () => {
      cancelled = true;
      clearTimeout(timer);
      controller.abort();
    };
  }, []);

  return <AutosContext.Provider value={state}>{children}</AutosContext.Provider>;
}

export function useAutos() {
  return useContext(AutosContext);
}
