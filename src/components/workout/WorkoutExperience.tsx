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
  const [isDetailOpen, setIsDetailOpen] = useState(false);

  function openExercise(exercise: Exercise) {
    setSelectedExercise(exercise);
    setIsDetailOpen(true);
  }

  function closeExercise() {
    setIsDetailOpen(false);
  }

  return (
    <div className="app-container grid gap-8">
      <WorkoutHeader workout={workout} />
      <ExerciseList exercises={workout.exercises} onSelect={openExercise} />
      <ExerciseDetailDialog
        open={isDetailOpen}
        exercise={selectedExercise}
        onClose={closeExercise}
        onClosed={() => setSelectedExercise(null)}
      />
    </div>
  );
}

