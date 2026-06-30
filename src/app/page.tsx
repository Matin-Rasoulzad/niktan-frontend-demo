import { getWorkoutDay } from "@/features/workout/getWorkoutDay";
import { WorkoutExperience } from "@/components/workout/WorkoutExperience";

export default async function Home() {
  const workout = await getWorkoutDay();

  return (
    <main className="app-shell">
      <WorkoutExperience workout={workout} />
    </main>
  );
}
