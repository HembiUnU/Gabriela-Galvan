import { cn } from "@/lib/cn";
import { Reveal } from "./Reveal";

export function SectionHeading({
  eyebrow,
  title,
  lead,
  align = "left",
  dark = false,
  className,
}) {
  return (
    <Reveal
      className={cn(
        "max-w-content",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      {eyebrow && <p className={dark ? "eyebrow-on-dark" : "eyebrow"}>{eyebrow}</p>}
      <h2
        className={cn(
          "mt-3 text-display",
          dark ? "text-white" : "text-navy-900"
        )}
      >
        {title}
      </h2>
      <div
        className={cn("rule-gold mt-5", align === "center" && "mx-auto")}
        aria-hidden="true"
      />
      {lead && (
        <p
          className={cn(
            "mt-5 text-lead",
            dark ? "text-navy-200" : "text-ink-500"
          )}
        >
          {lead}
        </p>
      )}
    </Reveal>
  );
}
