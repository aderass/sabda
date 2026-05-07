import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  maxWidth?: string;
  className?: string;
  suffix?: ReactNode;
  as?: "h1" | "h2" | "h3";
}

/**
 * Section heading block used across composite homepage sections.
 */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  maxWidth,
  className,
  suffix,
  as = "h2",
}: SectionHeadingProps) {
  const TitleTag = as;

  return (
    <div className={cn("section-heading", `section-heading--${align}`, className)} style={{ maxWidth }}>
      {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
      <div className="section-heading__row">
        <TitleTag>{title}</TitleTag>
        {suffix ? <div>{suffix}</div> : null}
      </div>
      {description ? <p className="section-description">{description}</p> : null}
    </div>
  );
}
