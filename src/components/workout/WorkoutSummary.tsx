import type { WorkoutMetric } from "@/features/workout";

type WorkoutSummaryProps = {
  metrics: WorkoutMetric[];
};

export function WorkoutSummary({ metrics }: WorkoutSummaryProps) {
  return (
    <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {metrics.map((metric) => (
        <div
          key={metric.label}
          className="surface rounded-[24px] p-4 text-center shadow-none"
        >
          <dt className="text-xs font-bold text-muted">{metric.label}</dt>
          <dd className="mt-2 text-xl font-black text-foreground">{metric.value}</dd>
        </div>
      ))}
    </dl>
  );
}

