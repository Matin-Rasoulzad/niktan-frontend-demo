import { getWorkoutDay } from "@/features/workout";

export default async function Home() {
  const workout = await getWorkoutDay();

  return (
    <main className="min-h-dvh px-5 py-8">
      <section className="mx-auto max-w-3xl">
        <p className="text-sm text-muted">{workout.focus}</p>
        <h1 className="mt-3 text-4xl font-black tracking-normal text-foreground">
          {workout.title}
        </h1>
        <p className="mt-4 text-muted">{workout.coachTip}</p>
      </section>
    </main>
  );
}
