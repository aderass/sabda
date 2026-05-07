import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionProps {
  children: ReactNode;
  id?: string;
  className?: string;
  variant?: "default" | "muted" | "accent";
}

export function Section({ children, id, className, variant = "default" }: SectionProps) {
  return (
    <section id={id} className={cn("section", `section--${variant}`, className)}>
      {children}
    </section>
  );
}

