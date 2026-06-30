import type { ExerciseParsed, WorkoutDayParsed } from "./workout.schema";
import type { Exercise, WorkoutDay, WorkoutMetric } from "./workout.types";

const persianNumberFormatter = new Intl.NumberFormat("fa-IR", {
  useGrouping: false,
});

export function toPersianNumber(value: number): string {
  return persianNumberFormatter.format(value);
}

export function formatRest(seconds: number): string {
  if (seconds < 60) {
    return `${toPersianNumber(seconds)} ثانیه`;
  }

  const minutes = seconds / 60;
  return Number.isInteger(minutes)
    ? `${toPersianNumber(minutes)} دقیقه`
    : `${toPersianNumber(seconds)} ثانیه`;
}

function normalizeOptionalUrl(value: string | undefined): string | null {
  return value?.trim() ? value : null;
}

function buildExerciseMetrics(exercise: ExerciseParsed): WorkoutMetric[] {
  const metrics: WorkoutMetric[] = [
    {
      label: "ست و تکرار",
      value: `${toPersianNumber(exercise.sets)} × ${toPersianNumber(exercise.reps)}`,
    },
    {
      label: "استراحت",
      value: formatRest(exercise.rest_sec),
    },
  ];

  if (exercise.target_rpe) {
    metrics.push({
      label: "شدت",
      value: `RPE ${toPersianNumber(exercise.target_rpe)}`,
    });
  }

  if (exercise.tempo) {
    metrics.push({
      label: "تمپو",
      value: exercise.tempo,
    });
  }

  return metrics;
}

function normalizeExercise(exercise: ExerciseParsed): Exercise {
  const muscles = exercise.muscles.filter(Boolean);

  return {
    id: exercise.id,
    title: exercise.name_fa,
    englishName: exercise.name_en,
    imageUrl: normalizeOptionalUrl(exercise.image_url),
    videoUrl: normalizeOptionalUrl(exercise.video_url),
    sets: exercise.sets,
    reps: exercise.reps,
    restSeconds: exercise.rest_sec,
    targetRpe: exercise.target_rpe ?? null,
    tempo: exercise.tempo ?? null,
    equipment: exercise.equipment ?? null,
    difficulty: exercise.difficulty_fa ?? null,
    muscles,
    primaryMuscle: muscles[0] ?? null,
    tip: exercise.tip ?? null,
    instructions: exercise.instructions_fa,
    metrics: buildExerciseMetrics(exercise),
  };
}

function buildSummary(exercises: Exercise[]): WorkoutMetric[] {
  const totalSets = exercises.reduce((sum, exercise) => sum + exercise.sets, 0);
  const restValues = new Set(exercises.map((exercise) => exercise.restSeconds));
  const firstRest = exercises[0]?.restSeconds ?? 0;
  const beginnerCount = exercises.filter((exercise) =>
    exercise.difficulty?.includes("مبتدی"),
  ).length;

  return [
    {
      label: "حرکت",
      value: toPersianNumber(exercises.length),
    },
    {
      label: "مجموع ست",
      value: toPersianNumber(totalSets),
    },
    {
      label: "استراحت",
      value: restValues.size === 1 ? formatRest(firstRest) : "متغیر",
    },
    {
      label: "سطح",
      value: beginnerCount >= exercises.length / 2 ? "مبتدی" : "ترکیبی",
    },
  ];
}

export function normalizeWorkoutDay(parsed: WorkoutDayParsed): WorkoutDay {
  const exercises = parsed.exercises.map(normalizeExercise);

  return {
    title: parsed.day_title,
    focus: parsed.focus,
    coachTip: parsed.coach_tip,
    exercises,
    summary: buildSummary(exercises),
  };
}

