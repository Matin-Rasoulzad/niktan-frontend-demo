export type WorkoutMetric = {
  label: string;
  value: string;
};

export type Exercise = {
  id: number;
  title: string;
  englishName: string;
  imageUrl: string | null;
  videoUrl: string | null;
  sets: number;
  reps: number;
  restSeconds: number;
  targetRpe: number | null;
  tempo: string | null;
  equipment: string | null;
  difficulty: string | null;
  muscles: string[];
  primaryMuscle: string | null;
  tip: string | null;
  instructions: string[];
  metrics: WorkoutMetric[];
};

export type WorkoutDay = {
  title: string;
  focus: string;
  coachTip: string;
  exercises: Exercise[];
  summary: WorkoutMetric[];
};

