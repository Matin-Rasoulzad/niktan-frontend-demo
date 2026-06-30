import { cx } from "@/lib/format";

type MetricPillProps = {
  label: string;
  value: string;
  tone?: "neutral" | "brand" | "accent";
  className?: string;
};

const toneClass = {
  neutral: "bg-surface-2 text-foreground",
  brand: "bg-brand-soft text-brand-dark",
  accent: "bg-accent-soft text-accent",
};

export function MetricPill({
  label,
  value,
  tone = "neutral",
  className,
}: MetricPillProps) {
  return (
    <span
      className={cx(
        "inline-flex min-h-9 items-center gap-2 rounded-2xl px-3 text-xs font-bold",
        toneClass[tone],
        className,
      )}
    >
      <span className="text-muted">{label}</span>
      <span>{value}</span>
    </span>
  );
}

