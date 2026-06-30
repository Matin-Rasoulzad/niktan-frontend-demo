import { ExerciseCard } from "./ExerciseCard";
import type { Exercise } from "@/features/workout";

type ExerciseListProps = {
  exercises: Exercise[];
  onSelect?: (exercise: Exercise) => void;
};

export function ExerciseList({ exercises, onSelect }: ExerciseListProps) {
  return (
    <section aria-labelledby="exercise-list-title">
      <div className="mb-4 flex items-end justify-between gap-4">
        <div>
          <p className="text-sm font-bold text-brand">حرکت‌ها</p>
          <h2
            id="exercise-list-title"
            className="mt-1 text-2xl font-black text-foreground"
          >
            مسیر تمرین امروز
          </h2>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        {exercises.map((exercise, index) => (
          <ExerciseCard
            key={exercise.id}
            exercise={exercise}
            priority={index < 2}
            onSelect={onSelect}
          />
        ))}
      </div>
    </section>
  );
}

