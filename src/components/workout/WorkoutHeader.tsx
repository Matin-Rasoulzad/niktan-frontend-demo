import { Activity, Dumbbell } from "lucide-react";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { CoachTip } from "./CoachTip";
import { WorkoutSummary } from "./WorkoutSummary";
import type { WorkoutDay } from "@/features/workout";

type WorkoutHeaderProps = {
  workout: WorkoutDay;
};

export function WorkoutHeader({ workout }: WorkoutHeaderProps) {
  return (
    <header className="grid gap-5 lg:grid-cols-[1fr_360px] lg:items-stretch">
      <section className="surface overflow-hidden rounded-[34px] p-5 md:p-7">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="inline-flex size-12 items-center justify-center rounded-[22px] bg-brand text-white shadow-[var(--app-shadow-soft)]">
              <Dumbbell aria-hidden="true" size={23} strokeWidth={2.4} />
            </span>
            <div>
              <p className="text-sm font-bold text-muted">تمرین امروز</p>
              <p className="mt-1 text-xs font-bold text-brand">{workout.focus}</p>
            </div>
          </div>
          <ThemeToggle />
        </div>

        <div className="mt-8 max-w-2xl md:mt-9">
          <h1 className="max-w-full text-balance text-3xl font-black leading-[1.45] tracking-normal text-foreground [overflow-wrap:anywhere] sm:text-4xl md:text-5xl">
            {workout.title}
          </h1>
          <p className="mt-5 max-w-xl text-base leading-8 text-muted md:text-lg">
            برنامه امروز برای شروع کنترل‌شده، فرم دقیق و پیشرفت قابل اعتماد
            طراحی شده است.
          </p>
        </div>
      </section>

      <section className="grid gap-4">
        <CoachTip>{workout.coachTip}</CoachTip>
        <div className="rounded-[28px] border border-brand/15 bg-brand p-5 text-white shadow-[var(--app-shadow-soft)]">
          <div className="flex items-center gap-3">
            <span className="inline-flex size-10 items-center justify-center rounded-2xl bg-white/15">
              <Activity aria-hidden="true" size={18} strokeWidth={2.3} />
            </span>
            <div>
              <p className="text-xs font-bold text-white/75">ریتم پیشنهادی</p>
              <p className="mt-1 text-lg font-black">آرام، دقیق، بدون عجله</p>
            </div>
          </div>
        </div>
      </section>

      <section className="lg:col-span-2">
        <WorkoutSummary metrics={workout.summary} />
      </section>
    </header>
  );
}

