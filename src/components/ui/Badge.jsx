import { cn } from "@/lib/cn";

const tones = {
  emerald: "bg-emerald-600 text-white",
  gold: "bg-gold-600 text-white",
  blue: "bg-blue-600 text-white",
  navy: "bg-navy-900/85 text-white backdrop-blur-sm",
  soft: "bg-navy-50 text-navy-700 ring-1 ring-navy-900/8",
  light: "bg-white/12 text-white ring-1 ring-white/20 backdrop-blur-sm",
};

export function Badge({ tone = "soft", className, children, ...props }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-pill px-2.5 py-1",
        "text-xs font-semibold tracking-wide",
        tones[tone],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
