import { motion } from "motion/react";
import { ChevronLeft, Clock3 } from "lucide-react";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { MetricPill } from "@/components/ui/MetricPill";
import { MuscleChip } from "@/components/ui/MuscleChip";
import type { Exercise } from "@/features/workout";

type ExerciseCardProps = {
  exercise: Exercise;
  priority?: boolean;
  onSelect?: (exercise: Exercise) => void;
};

export function ExerciseCard({
  exercise,
  priority = false,
  onSelect,
}: ExerciseCardProps) {
  const difficultyLabel = exercise.difficulty ?? "سطح تمرین";

  const content = (
    <>
      <div className="flex min-w-0 flex-col items-center gap-3">
        <MediaFrame
          src={exercise.imageUrl}
          alt={`تصویر حرکت ${exercise.title}`}
          priority={priority}
          className="aspect-square min-h-[104px] w-full"
        />
        <span className="inline-flex min-h-8 w-full items-center justify-center gap-1.5 rounded-2xl bg-surface-2 px-2 text-xs font-bold text-muted">
          <Clock3 aria-hidden="true" size={14} />
          <span className="truncate">{difficultyLabel}</span>
        </span>
      </div>

      <div className="min-w-0">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h2 className="max-w-full text-balance text-lg font-black leading-8 text-foreground [overflow-wrap:anywhere]">
              {exercise.title}
            </h2>
            <p
              dir="ltr"
              className="mt-1 max-w-full truncate text-center text-xs font-semibold text-muted"
            >
              {exercise.englishName}
            </p>
          </div>
          <span className="hidden size-9 shrink-0 items-center justify-center rounded-2xl bg-surface-2 text-muted transition group-hover:bg-brand group-hover:text-white sm:inline-flex">
            <ChevronLeft aria-hidden="true" size={18} strokeWidth={2.4} />
          </span>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {exercise.metrics.slice(0, 2).map((metric, index) => (
            <MetricPill
              key={metric.label}
              label={metric.label}
              value={metric.value}
              tone={index === 0 ? "brand" : "neutral"}
            />
          ))}
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          {exercise.primaryMuscle ? (
            <MuscleChip active>{exercise.primaryMuscle}</MuscleChip>
          ) : null}
          {exercise.equipment ? <MuscleChip>{exercise.equipment}</MuscleChip> : null}
        </div>
      </div>
    </>
  );

  if (onSelect) {
    return (
      <motion.button
        type="button"
        className="group surface focus-ring grid w-full grid-cols-[104px_1fr] gap-4 rounded-[30px] p-3 text-start transition-colors duration-300 hover:border-brand/40 hover:shadow-[var(--app-shadow)] md:grid-cols-[132px_1fr] md:p-4"
        whileHover={{ y: -4, scale: 1.01 }}
        whileTap={{ y: 0, scale: 0.985 }}
        transition={{ type: "spring", stiffness: 420, damping: 30, mass: 0.8 }}
        onClick={() => onSelect(exercise)}
      >
        {content}
      </motion.button>
    );
  }

  return (
    <motion.article
      className="surface grid grid-cols-[104px_1fr] gap-4 rounded-[30px] p-3 md:grid-cols-[132px_1fr] md:p-4"
      initial={{ y: 14, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
    >
      {content}
    </motion.article>
  );
}

