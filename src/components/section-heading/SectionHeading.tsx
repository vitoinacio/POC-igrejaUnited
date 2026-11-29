import type { SectionHeadingProps } from "./section-heading.types";
import { cn } from "@/lib/utils";
export function SectionHeading({
  eyebrow,
  title,
  description,
  className,
  titleClassName,
}: SectionHeadingProps) {
  return (
    <div className={cn("mb-7 max-w-2xl", className)}>
      {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
      <h2 className={cn("section-title", titleClassName)}>{title}</h2>
      {description && <p className="body-copy mt-3">{description}</p>}
    </div>
  );
}
