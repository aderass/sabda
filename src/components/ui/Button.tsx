import type { MouseEventHandler, ReactNode } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "ghost";

type ButtonProps = {
  href: string;
  variant?: ButtonVariant;
  children: ReactNode;
  className?: string;
  onClick?: MouseEventHandler<HTMLAnchorElement | HTMLButtonElement>;
  target?: string;
  rel?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
};

/**
 * Reusable button/link component with consistent brand styling.
 */
export function Button({
  href,
  variant = "primary",
  className,
  children,
  onClick,
  target,
  rel,
  type = "button",
  disabled,
}: ButtonProps) {
  const classes = cn("button", `button--${variant}`, className);

  if (href) {
    return (
      <Link className={classes} href={href} onClick={onClick} target={target} rel={rel}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} type={type} onClick={onClick as MouseEventHandler<HTMLButtonElement>} disabled={disabled}>
      {children}
    </button>
  );
}
