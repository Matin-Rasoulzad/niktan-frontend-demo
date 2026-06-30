import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cx } from "@/lib/format";

type ButtonVariant = "primary" | "secondary" | "ghost";
type ButtonSize = "md" | "sm" | "icon";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
};

const variantClass: Record<ButtonVariant, string> = {
  primary:
    "bg-brand text-white shadow-[var(--app-shadow-soft)] hover:bg-brand-dark active:translate-y-px",
  secondary:
    "border border-border bg-surface text-foreground hover:bg-surface-2 active:translate-y-px",
  ghost: "text-muted hover:bg-surface-2 hover:text-foreground active:translate-y-px",
};

const sizeClass: Record<ButtonSize, string> = {
  md: "min-h-11 rounded-2xl px-5 text-sm font-bold",
  sm: "min-h-9 rounded-xl px-4 text-xs font-bold",
  icon: "size-11 rounded-2xl p-0",
};

export function Button({
  className,
  variant = "primary",
  size = "md",
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cx(
        "focus-ring inline-flex items-center justify-center gap-2 transition duration-200 disabled:pointer-events-none disabled:opacity-50",
        variantClass[variant],
        sizeClass[size],
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}

