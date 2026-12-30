import { useCallback, useEffect, useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  CheckCircle2,
  ExternalLink,
  Eye,
  EyeOff,
  Loader2,
  LogOut,
  Pencil,
  Plus,
  Trash2,
  TriangleAlert,
} from "lucide-react";
import { api } from "./api";
import { AutoEditor } from "./AutoEditor";
import { seedAutos } from "@/data/autos";
import { statusMeta, types } from "@/data/autoTypes";
import { formatMXN, formatKm } from "@/lib/format";
import { site } from "@/data/site";
import { cn } from "@/lib/cn";

export function AdminApp() {
  const [phase, setPhase] = useState("checking"); // checking | login | unconfigured | loading | ready | error
  const [autos, setAutos] = useState([]);
  const [fromSeed, setFromSeed] = useState(false);
  const [editing, setEditing] = useState(null); // null | { index: number | null }
  const [toast, setToast] = useState(null); // { tone, text }
  const [loginError, setLoginError] = useState("");
  const [busyRow, setBusyRow] = useState(null);

  const notify = useCallback((tone, text) => {
    setToast({ tone, text, at: Date.now() });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), toast.tone === "error" ? 7000 : 4500);
    return () => clearTimeout(t);
  }, [toast]);

  const load = useCallback(async () => {
    setPhase("loading");
    try {
      const data = await api.load();
      if (Array.isArray(data.autos)) {
        setAutos(data.autos);
        setFromSeed(false);
      } else {
        setAutos(seedAutos.map(({ ...a }) => a));
        setFromSeed(true);
      }
      setPhase("ready");
    } catch (e) {
      if (e.status === 401) setPhase("login");
      else {
        setLoginError(e.message);
        setPhase("error");
      }
    }
  }, []);

  useEffect(() => {
    api
      .session()
      .then((s) => {
        if (!s.configured) setPhase("unconfigured");
        else if (s.admin) load();
        else setPhase("login");
      })
      .catch(() => {
        setLoginError("No se pudo conectar con el panel.");
        setPhase("error");
      });
  }, [load]);

  /** Guarda la lista completa y la deja publicada. */
  async function persist(next, message) {
    try {
      const doc = await api.save(next);
      setAutos(doc.autos);
      setFromSeed(false);
      notify("ok", message);
      return doc;
    } catch (e) {
      if (e.status === 401) {
        setLoginError("Tu sesión terminó. Vuelve a entrar; tus cambios no se guardaron.");
        setPhase("login");
      } else if (!e.details) {
        notify("error", e.message);
      }
      throw e;
    }
  }

  async function rowAction(index, next, message) {
    setBusyRow(index);
    try {
      await persist(next, message);
    } catch {
      /* el aviso ya se mostró */
    } finally {
      setBusyRow(null);
    }
  }

  function changeStatus(index, status) {
    const next = autos.map((a, i) => (i === index ? { ...a, status } : a));
    rowAction(index, next, `Listo: ${titleOf(autos[index])} ahora está “${statusMeta[status].label}”.`);
  }

  function move(index, dir) {
    const to = index + dir;
    if (to < 0 || to >= autos.length) return;
    const next = [...autos];
    [next[index], next[to]] = [next[to], next[index]];
    rowAction(to, next, "Orden actualizado.");
  }

  function remove(index) {
    const a = autos[index];
    const ok = window.confirm(
      `¿Eliminar ${titleOf(a)} ${a.year} de la página?\n\nSi solo se vendió, mejor cámbialo a “Vendido”. Eliminar no se puede deshacer desde el panel.`
    );
    if (!ok) return;
    rowAction(index, autos.filter((_, i) => i !== index), `${titleOf(a)} se eliminó de la página.`);
  }

  async function saveFromEditor(auto) {
    const index = editing.index;
    const next = index === null ? [auto, ...autos] : autos.map((a, i) => (i === index ? auto : a));
    await persist(next, index === null ? `${titleOf(auto)} ya está publicado.` : "Cambios guardados y publicados.");
    setEditing(null);
  }

  async function logout() {
    await api.logout().catch(() => {});
    setAutos([]);
    setPhase("login");
  }

  if (phase === "checking" || phase === "loading") {
    return (
      <Screen>
        <Loader2 className="mx-auto size-8 animate-spin text-navy-400" aria-label="Cargando" />
      </Screen>
    );
  }

  if (phase === "unconfigured") {
    return (
      <Screen>
        <Card>
          <TriangleAlert className="size-8 text-gold-600" />
          <h1 className="mt-3 font-display text-xl font-semibold text-navy-900">El panel aún no está activado</h1>
          <p className="mt-2 text-sm text-ink-500">
            Falta configurar la contraseña del panel (variable <code>ADMIN_PASSWORD</code>) en Vercel.
          </p>
        </Card>
      </Screen>
    );
  }

  if (phase === "error") {
    return (
      <Screen>
        <Card>
          <TriangleAlert className="size-8 text-gold-600" />
          <p className="mt-3 text-sm text-navy-800">{loginError}</p>
          <button type="button" onClick={() => location.reload()} className="mt-4 text-sm font-semibold text-gold-700">
            Intentar de nuevo
          </button>
        </Card>
      </Screen>
    );
  }

  if (phase === "login") {
    return (
      <Login
        error={loginError}
        onSuccess={() => {
          setLoginError("");
          load();
        }}
      />
    );
  }

  return (
    <div className="mx-auto min-h-dvh max-w-3xl px-4 sm:px-6">
      {toast && <Toast {...toast} onClose={() => setToast(null)} />}

      {editing ? (
        <AutoEditor
          key={editing.index ?? "nuevo"}
          auto={editing.index === null ? null : autos[editing.index]}
          existingIds={autos.map((a) => a.id)}
          onSave={saveFromEditor}
          onCancel={() => setEditing(null)}
        />
      ) : (
        <>
          <header className="flex items-center justify-between gap-3 py-5">
            <div className="flex items-center gap-3">
              <img src={site.employerLogo} alt="IM Motors" className="h-9 w-auto" />
              <div className="border-l border-navy-900/15 pl-3 leading-tight">
                <p className="font-display text-base font-semibold text-navy-900">Panel de autos</p>
                <p className="text-xs text-ink-500">{site.name}</p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <a
                href="/"
                target="_blank"
                rel="noopener"
                className="flex items-center gap-1.5 rounded-pill px-3 py-2 text-sm font-semibold text-navy-700 hover:bg-navy-900/5"
              >
                <ExternalLink className="size-4" />
                <span className="hidden sm:inline">Ver página</span>
              </a>
              <button
                type="button"
                onClick={logout}
                className="flex items-center gap-1.5 rounded-pill px-3 py-2 text-sm font-semibold text-navy-700 hover:bg-navy-900/5"
              >
                <LogOut className="size-4" />
                <span className="hidden sm:inline">Salir</span>
              </button>
            </div>
          </header>

          {fromSeed && (
            <div className="rounded-xl bg-blue-600/8 p-4 text-sm text-blue-700 ring-1 ring-blue-600/20">
              Estos son los autos que hoy se ven en la página. En cuanto guardes el primer cambio, el panel queda a cargo
              del inventario.
            </div>
          )}

          <div className="mt-4 flex flex-wrap items-end justify-between gap-3">
            <div>
              <h1 className="font-display text-2xl font-semibold text-navy-900">Tus autos</h1>
              <p className="mt-1 text-sm text-ink-500">{summary(autos)}</p>
            </div>
            <button
              type="button"
              onClick={() => setEditing({ index: null })}
              className="flex items-center gap-2 rounded-pill bg-gold-600 px-5 py-3 text-sm font-semibold text-white shadow-gold hover:bg-gold-700"
            >
              <Plus className="size-4" /> Agregar auto
            </button>
          </div>

          <p className="mt-3 text-xs text-ink-400">
            El orden de esta lista es el orden “Recomendados” de la página. Los cambios se publican al momento; la página
            puede tardar hasta un minuto en mostrarlos.
          </p>

          <ul className="mt-5 space-y-3 pb-16">
            {autos.map((a, i) => (
              <AutoRow
                key={a.id}
                auto={a}
                index={i}
                total={autos.length}
                busy={busyRow !== null}
                saving={busyRow === i}
                onEdit={() => setEditing({ index: i })}
                onStatus={(s) => changeStatus(i, s)}
                onMove={(dir) => move(i, dir)}
                onRemove={() => remove(i)}
              />
            ))}
          </ul>

          {autos.length === 0 && (
            <p className="rounded-xl bg-white p-8 text-center text-sm text-ink-500">
              No hay autos. Toca “Agregar auto” para subir el primero.
            </p>
          )}
        </>
      )}
    </div>
  );
}

/* ---------------------------------------------------------------- */

const titleOf = (a) => [a.brand, a.model, a.version].filter(Boolean).join(" ");
const typeLabel = (id) => types.find((t) => t.id === id)?.label ?? id;

function summary(autos) {
  const count = (s) => autos.filter((a) => a.status === s).length;
  const n = (k, one, many) => `${k} ${k === 1 ? one : many}`;
  const parts = [n(autos.length, "auto", "autos"), n(count("disponible"), "disponible", "disponibles")];
  if (count("apartado")) parts.push(n(count("apartado"), "apartado", "apartados"));
  if (count("vendido")) parts.push(n(count("vendido"), "vendido", "vendidos"));
  return parts.join(" · ");
}

const statusStyle = {
  disponible: "bg-emerald-50 text-emerald-800 ring-emerald-200",
  apartado: "bg-gold-50 text-gold-800 ring-gold-200",
  vendido: "bg-navy-100 text-navy-700 ring-navy-200",
};

function AutoRow({ auto, index, total, busy, saving, onEdit, onStatus, onMove, onRemove }) {
  const cover = auto.cover || auto.photos[0];
  return (
    <li className={cn("rounded-2xl bg-white p-3 shadow-card ring-1 ring-navy-900/5", auto.status === "vendido" && "opacity-75")}>
      <div className="flex gap-3">
        <button type="button" onClick={onEdit} className="relative shrink-0 overflow-hidden rounded-xl" aria-label={`Editar ${titleOf(auto)}`}>
          <img src={cover} alt="" className="h-20 w-26 bg-navy-50 object-cover sm:h-24 sm:w-32" loading="lazy" />
        </button>
        <div className="min-w-0 flex-1">
          <p className="truncate font-display text-base font-semibold text-navy-900">
            {titleOf(auto)} <span className="font-sans font-normal text-ink-500">{auto.year}</span>
          </p>
          <p className="tnum text-lg font-semibold text-navy-900">{formatMXN(auto.price)}</p>
          <p className="truncate text-xs text-ink-500">
            {typeLabel(auto.type)} · {auto.transmission} · {formatKm(auto.km) ?? "Km a consultar"} · {auto.photos.length} {auto.photos.length === 1 ? "foto" : "fotos"}
          </p>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-navy-900/8 pt-3">
        <label className="sr-only" htmlFor={`st-${auto.id}`}>
          Estado
        </label>
        <select
          id={`st-${auto.id}`}
          value={auto.status}
          disabled={busy}
          onChange={(e) => onStatus(e.target.value)}
          className={cn("rounded-pill py-2 pl-3 pr-8 text-sm font-semibold ring-1", statusStyle[auto.status])}
        >
          {Object.entries(statusMeta).map(([id, s]) => (
            <option key={id} value={id}>
              {s.label}
            </option>
          ))}
        </select>
        {saving && <Loader2 className="size-4 animate-spin text-navy-400" aria-label="Guardando" />}

        <div className="ml-auto flex items-center gap-1">
          <RowButton label="Subir en la lista" onClick={() => onMove(-1)} disabled={busy || index === 0}>
            <ArrowUp />
          </RowButton>
          <RowButton label="Bajar en la lista" onClick={() => onMove(1)} disabled={busy || index === total - 1}>
            <ArrowDown />
          </RowButton>
          <RowButton label="Eliminar" onClick={onRemove} disabled={busy} danger>
            <Trash2 />
          </RowButton>
          <button
            type="button"
            onClick={onEdit}
            disabled={busy}
            className="ml-1 flex items-center gap-1.5 rounded-pill bg-navy-900 px-4 py-2 text-sm font-semibold text-white hover:bg-navy-800 disabled:opacity-50"
          >
            <Pencil className="size-3.5" /> Editar
          </button>
        </div>
      </div>
    </li>
  );
}

function RowButton({ label, danger, children, ...props }) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      className={cn(
        "grid size-9 place-items-center rounded-lg transition-colors disabled:opacity-30 [&>svg]:size-4",
        danger ? "text-gold-700 hover:bg-gold-50" : "text-navy-600 hover:bg-navy-50"
      )}
      {...props}
    >
      {children}
    </button>
  );
}

function Login({ error, onSuccess }) {
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState(error);

  async function submit(e) {
    e.preventDefault();
    if (!password) return;
    setBusy(true);
    setMessage("");
    try {
      await api.login(password);
      onSuccess();
    } catch (err) {
      setMessage(err.message);
      setBusy(false);
    }
  }

  return (
    <Screen>
      <form onSubmit={submit} className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-card ring-1 ring-navy-900/5">
        <img src={site.employerLogo} alt="IM Motors" className="h-12 w-auto" />
        <h1 className="mt-5 font-display text-xl font-semibold text-navy-900">Panel de autos</h1>
        <p className="mt-1 text-sm text-ink-500">Entra para agregar, editar o quitar autos de tu página.</p>

        <label className="mt-6 block text-sm font-semibold text-navy-800" htmlFor="pw">
          Contraseña
        </label>
        <div className="relative mt-1.5">
          <input
            id="pw"
            type={show ? "text" : "password"}
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded-xl border border-navy-900/15 px-3.5 py-3 pr-12 text-base text-navy-900 focus:border-gold-500 focus:outline-none"
            autoFocus
          />
          <button
            type="button"
            onClick={() => setShow((s) => !s)}
            className="absolute inset-y-0 right-0 grid w-12 place-items-center text-navy-500"
            aria-label={show ? "Ocultar contraseña" : "Mostrar contraseña"}
          >
            {show ? <EyeOff className="size-5" /> : <Eye className="size-5" />}
          </button>
        </div>
        {message && (
          <p className="mt-3 text-sm font-medium text-gold-700" role="alert">
            {message}
          </p>
        )}
        <button
          type="submit"
          disabled={busy || !password}
          className="mt-5 flex w-full items-center justify-center gap-2 rounded-pill bg-gold-600 px-5 py-3 text-sm font-semibold text-white shadow-gold hover:bg-gold-700 disabled:opacity-60"
        >
          {busy && <Loader2 className="size-4 animate-spin" />} Entrar
        </button>
      </form>
    </Screen>
  );
}

function Screen({ children }) {
  return <div className="flex min-h-dvh items-center justify-center p-4">{children}</div>;
}

function Card({ children }) {
  return <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-card ring-1 ring-navy-900/5">{children}</div>;
}

function Toast({ tone, text, onClose }) {
  return (
    <div className="fixed inset-x-0 top-3 z-50 flex justify-center px-4" role="status" aria-live="polite">
      <button
        type="button"
        onClick={onClose}
        className={cn(
          "flex max-w-md items-start gap-2 rounded-xl px-4 py-3 text-left text-sm font-medium shadow-lg",
          tone === "error" ? "bg-gold-700 text-white" : "bg-navy-900 text-white"
        )}
      >
        {tone === "error" ? (
          <TriangleAlert className="mt-0.5 size-4 shrink-0" />
        ) : (
          <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-400" />
        )}
        {text}
      </button>
    </div>
  );
}
