"use client";

import { useState } from "react";
import { ExerciseDetailDialog } from "./ExerciseDetailDialog";
import { ExerciseList } from "./ExerciseList";
import { WorkoutHeader } from "./WorkoutHeader";
import type { Exercise, WorkoutDay } from "@/features/workout";

type WorkoutExperienceProps = {
  workout: WorkoutDay;
};

export function WorkoutExperience({ workout }: WorkoutExperienceProps) {
  const [selectedExercise, setSelectedExercise] = useState<Exercise | null>(null);

  return (
    <div className="app-container grid gap-8">
      <WorkoutHeader workout={workout} />
      <ExerciseList exercises={workout.exercises} onSelect={setSelectedExercise} />
      <ExerciseDetailDialog
        exercise={selectedExercise}
        onClose={() => setSelectedExercise(null)}
      />
    </div>
  );
}

