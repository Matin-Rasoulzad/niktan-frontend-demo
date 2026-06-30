import { z } from "zod";

const nonEmptyText = z.string().trim().min(1);

export const ExerciseSchema = z.object({
  id: z.number().int().positive(),
  name_fa: nonEmptyText,
  name_en: nonEmptyText,
  image_url: z.url().optional().or(z.literal("")),
  video_url: z.url().optional().or(z.literal("")),
  sets: z.number().int().positive(),
  reps: z.number().int().positive(),
  rest_sec: z.number().int().nonnegative(),
  target_rpe: z.number().min(1).max(10).optional(),
  tempo: nonEmptyText.optional(),
  equipment: nonEmptyText.optional(),
  difficulty_fa: nonEmptyText.optional(),
  muscles: z.array(nonEmptyText).default([]),
  tip: nonEmptyText.optional(),
  instructions_fa: z.array(nonEmptyText).default([]),
});

export const WorkoutDaySchema = z.object({
  day_title: nonEmptyText,
  focus: nonEmptyText,
  coach_tip: nonEmptyText,
  exercises: z.array(ExerciseSchema).min(1),
});

export type WorkoutDayInput = z.input<typeof WorkoutDaySchema>;
export type WorkoutDayParsed = z.infer<typeof WorkoutDaySchema>;
export type ExerciseParsed = z.infer<typeof ExerciseSchema>;

