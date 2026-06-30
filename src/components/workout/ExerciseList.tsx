import { motion } from "motion/react";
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

      <motion.div
        className="grid gap-4 lg:grid-cols-2"
        initial="hidden"
        animate="show"
        variants={{
          hidden: {},
          show: {
            transition: {
              staggerChildren: 0.055,
              delayChildren: 0.08,
            },
          },
        }}
      >
        {exercises.map((exercise, index) => (
          <motion.div
            key={exercise.id}
            variants={{
              hidden: { y: 18, opacity: 0 },
              show: { y: 0, opacity: 1 },
            }}
            transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
          >
            <ExerciseCard
              exercise={exercise}
              priority={index < 2}
              onSelect={onSelect}
            />
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}

