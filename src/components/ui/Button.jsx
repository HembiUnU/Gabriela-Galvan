import { cn } from "@/lib/cn";

/**
 * Jerarquía deliberada:
 *   action  -> esmeralda, UNA por pantalla visible (WhatsApp / contacto)
 *   gold    -> secundario de prestigio sobre fondo oscuro
 *   outline -> terciario sobre claro
 *   ghost   -> navegación y acciones de baja intención
 */
const variants = {
  action:
    "bg-action text-white shadow-cta hover:bg-emerald-700 active:bg-emerald-800",
  gold:
    "bg-gold-400 text-navy-900 shadow-gold hover:bg-gold-300 active:bg-gold-500",
  outline:
    "border border-navy-900/15 bg-white text-navy-900 hover:border-navy-900/35 hover:bg-navy-50",
  "outline-light":
    "border border-white/25 text-white hover:border-white/60 hover:bg-white/10",
  ghost: "text-navy-700 hover:bg-navy-50 hover:text-navy-900",
};

const sizes = {
  sm: "h-9 px-4 text-sm gap-1.5",
  md: "h-11 px-5 text-[0.9375rem] gap-2",
  lg: "h-13 px-7 text-base gap-2.5",
};

export function Button({
  as: Tag = "button",
  variant = "action",
  size = "md",
  className,
  children,
  ...props
}) {
  return (
    <Tag
      className={cn(
        "inline-flex items-center justify-center rounded-pill font-semibold",
        "transition-[background-color,border-color,box-shadow,transform] duration-200 ease-out-soft",
        "active:translate-y-px disabled:pointer-events-none disabled:opacity-50",
        // El área táctil mínima de 44px la garantizan los tamaños md/lg.
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {children}
    </Tag>
  );
}
