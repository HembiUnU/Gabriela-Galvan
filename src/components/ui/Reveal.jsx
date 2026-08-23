import { useReveal } from "@/hooks/useReveal";
import { cn } from "@/lib/cn";

/**
 * Envoltorio de animación de entrada. El delay escalona listas sin
 * necesidad de una librería de animación.
 */
export function Reveal({ as: Tag = "div", delay = 0, className, children, ...props }) {
  const [ref, shown] = useReveal();
  return (
    <Tag
      ref={ref}
      style={shown && delay ? { animationDelay: `${delay}ms` } : undefined}
      className={cn(shown ? "animate-fade-up" : "opacity-0", className)}
      {...props}
    >
      {children}
    </Tag>
  );
}
