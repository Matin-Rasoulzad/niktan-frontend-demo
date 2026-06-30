import { cx } from "@/lib/format";

type MuscleChipProps = {
  children: string;
  active?: boolean;
  className?: string;
};

export function MuscleChip({ children, active = false, className }: MuscleChipProps) {
  return (
    <span
      className={cx(
        "inline-flex min-h-8 items-center rounded-full border px-3 text-xs font-bold",
        active
          ? "border-success/25 bg-success-soft text-success"
          : "border-border bg-surface-2 text-muted",
        className,
      )}
    >
      {children}
    </span>
  );
}

