import { useId } from "react";
import { AlertCircle } from "lucide-react";
import { cn } from "@/lib/cn";

const control =
  "w-full rounded-card border bg-white px-4 py-3 text-navy-900 transition-colors duration-200 " +
  "placeholder:text-ink-300 focus:outline-none focus:ring-2 focus:ring-gold-500/60";

/**
 * Campo de formulario accesible.
 * La etiqueta siempre es visible: los placeholders como etiqueta desaparecen
 * al escribir y dejan al usuario sin saber qué está llenando.
 */
export function Field({ label, error, hint, required, children, className }) {
  const id = useId();
  const errorId = `${id}-error`;
  const hintId = `${id}-hint`;

  return (
    <div className={cn("min-w-0", className)}>
      <label htmlFor={id} className="block text-sm font-semibold text-navy-900">
        {label}
        {required && (
          <span className="ml-1 text-gold-700" aria-hidden="true">
            *
          </span>
        )}
      </label>

      {hint && (
        <p id={hintId} className="mt-1 text-xs text-ink-400">
          {hint}
        </p>
      )}

      <div className="mt-2">
        {children({
          id,
          required,
          "aria-invalid": error ? true : undefined,
          "aria-describedby": cn(error && errorId, hint && hintId) || undefined,
          className: cn(
            control,
            error
              ? "border-danger focus:ring-danger/40"
              : "border-navy-900/15 hocus:border-navy-900/30"
          ),
        })}
      </div>

      {/* role="alert" anuncia el error en cuanto aparece, sin robar el foco */}
      {error && (
        <p
          id={errorId}
          role="alert"
          className="mt-1.5 flex items-start gap-1.5 text-sm text-danger"
        >
          <AlertCircle className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
          {error}
        </p>
      )}
    </div>
  );
}
