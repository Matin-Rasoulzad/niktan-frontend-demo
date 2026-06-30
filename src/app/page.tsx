import { getWorkoutDay } from "@/features/workout";
import { ExerciseList } from "@/components/workout/ExerciseList";
import { WorkoutHeader } from "@/components/workout/WorkoutHeader";

export default async function Home() {
  const workout = await getWorkoutDay();

  return (
    <main className="app-shell">
      <div className="app-container grid gap-8">
        <WorkoutHeader workout={workout} />
        <ExerciseList exercises={workout.exercises} />
      </div>
    </main>
  );
}
