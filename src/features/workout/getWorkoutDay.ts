import "server-only";

import localWorkoutDay from "./workout-day.json";
import { normalizeWorkoutDay } from "./normalizeWorkoutDay";
import { WorkoutDaySchema } from "./workout.schema";
import type { WorkoutDay } from "./workout.types";

const WORKOUT_DATA_REVALIDATE_SECONDS = 60 * 60;

async function loadWorkoutSource(): Promise<unknown> {
  const remoteUrl = process.env.WORKOUT_DAY_URL;

  if (!remoteUrl) {
    return localWorkoutDay;
  }

  const response = await fetch(remoteUrl, {
    next: {
      revalidate: WORKOUT_DATA_REVALIDATE_SECONDS,
      tags: ["workout-day"],
    },
  });

  if (!response.ok) {
    throw new Error(`Workout source failed with ${response.status}`);
  }

  return response.json();
}

export async function getWorkoutDay(): Promise<WorkoutDay> {
  const source = await loadWorkoutSource();
  const parsed = WorkoutDaySchema.parse(source);

  return normalizeWorkoutDay(parsed);
}

