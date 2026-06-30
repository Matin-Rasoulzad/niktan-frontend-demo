"use client";

import { Dialog } from "@base-ui-components/react/dialog";
import { motion } from "motion/react";
import { Dumbbell, Gauge, Timer, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { MetricPill } from "@/components/ui/MetricPill";
import { MuscleChip } from "@/components/ui/MuscleChip";
import { formatRest, toPersianNumber, type Exercise } from "@/features/workout";

type ExerciseDetailDialogProps = {
  exercise: Exercise | null;
  onClose: () => void;
};

export function ExerciseDetailDialog({
  exercise,
  onClose,
}: ExerciseDetailDialogProps) {
  const isOpen = Boolean(exercise);

  return (
    <Dialog.Root
      open={isOpen}
      onOpenChange={(open) => {
        if (!open) {
          onClose();
        }
      }}
    >
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-40 bg-slate-950/45 backdrop-blur-sm transition-opacity duration-200 data-[ending-style]:opacity-0 data-[starting-style]:opacity-0" />
        {exercise ? (
          <Dialog.Popup
            className="fixed inset-x-0 bottom-0 z-50 mx-auto max-h-[92dvh] w-full max-w-3xl overflow-hidden rounded-t-[34px] border border-border bg-surface shadow-[var(--app-shadow)] outline-none md:inset-y-10 md:bottom-auto md:w-[min(760px,calc(100vw-48px))] md:rounded-[34px]"
            initialFocus={false}
          >
            <motion.div
              initial={{ y: 28, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="max-h-[92dvh] overflow-y-auto p-4 md:p-5"
            >
              <div className="mx-auto mb-4 h-1.5 w-16 rounded-full bg-border md:hidden" />

              <div className="flex items-start justify-between gap-3">
                <div>
                  <Dialog.Title className="text-2xl font-black leading-9 text-foreground md:text-3xl">
                    {exercise.title}
                  </Dialog.Title>
                  <Dialog.Description
                    dir="ltr"
                    className="mt-1 text-left text-sm font-semibold text-muted"
                  >
                    {exercise.englishName}
                  </Dialog.Description>
                </div>
                <Dialog.Close
                  aria-label="بستن جزئیات حرکت"
                  className="focus-ring inline-flex size-11 shrink-0 items-center justify-center rounded-2xl bg-surface-2 text-muted transition hover:text-foreground"
                >
                  <X aria-hidden="true" size={19} strokeWidth={2.3} />
                </Dialog.Close>
              </div>

              <div className="mt-5 overflow-hidden rounded-[28px] border border-border bg-surface-2">
                {exercise.videoUrl ? (
                  <video
                    key={exercise.videoUrl}
                    className="aspect-video w-full bg-black object-cover"
                    controls
                    preload="metadata"
                    poster={exercise.imageUrl ?? undefined}
                  >
                    <source src={exercise.videoUrl} type="video/mp4" />
                  </video>
                ) : (
                  <div className="flex aspect-video items-center justify-center text-sm font-bold text-muted">
                    ویدیو برای این حرکت موجود نیست
                  </div>
                )}
              </div>

              <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4">
                <MetricPill
                  label="ست و تکرار"
                  value={`${toPersianNumber(exercise.sets)} × ${toPersianNumber(exercise.reps)}`}
                  tone="brand"
                  className="justify-center"
                />
                <MetricPill
                  label="استراحت"
                  value={formatRest(exercise.restSeconds)}
                  className="justify-center"
                />
                {exercise.targetRpe ? (
                  <MetricPill
                    label="شدت"
                    value={`RPE ${toPersianNumber(exercise.targetRpe)}`}
                    tone="accent"
                    className="justify-center"
                  />
                ) : null}
                {exercise.tempo ? (
                  <MetricPill
                    label="تمپو"
                    value={exercise.tempo}
                    className="justify-center"
                  />
                ) : null}
              </div>

              <div className="mt-5 grid gap-3 rounded-[26px] border border-border bg-background-elevated p-4 sm:grid-cols-3">
                <InfoItem icon={<Dumbbell size={18} />} label="تجهیزات">
                  {exercise.equipment ?? "بدون تجهیزات"}
                </InfoItem>
                <InfoItem icon={<Gauge size={18} />} label="سطح">
                  {exercise.difficulty ?? "عمومی"}
                </InfoItem>
                <InfoItem icon={<Timer size={18} />} label="استراحت">
                  {formatRest(exercise.restSeconds)}
                </InfoItem>
              </div>

              <section className="mt-6">
                <h3 className="text-lg font-black text-foreground">عضلات درگیر</h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {exercise.muscles.map((muscle, index) => (
                    <MuscleChip key={muscle} active={index === 0}>
                      {muscle}
                    </MuscleChip>
                  ))}
                </div>
              </section>

              {exercise.tip ? (
                <section className="mt-6 rounded-[26px] border border-accent/25 bg-accent-soft p-4">
                  <h3 className="text-sm font-black text-accent">نکته اجرای حرکت</h3>
                  <p className="mt-2 text-sm leading-7 text-foreground">
                    {exercise.tip}
                  </p>
                </section>
              ) : null}

              <section className="mt-6">
                <h3 className="text-lg font-black text-foreground">مراحل انجام</h3>
                <ol className="mt-3 grid gap-3">
                  {exercise.instructions.map((instruction, index) => (
                    <li
                      key={`${exercise.id}-${index}`}
                      className="flex gap-3 rounded-[22px] border border-border bg-surface-2 p-4 text-sm leading-7 text-foreground"
                    >
                      <span className="inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-brand text-xs font-black text-white">
                        {toPersianNumber(index + 1)}
                      </span>
                      <span>{instruction}</span>
                    </li>
                  ))}
                </ol>
              </section>

              <div className="sticky bottom-0 mt-6 border-t border-border bg-surface/95 py-4 backdrop-blur">
                <Dialog.Close render={<Button className="w-full">متوجه شدم</Button>} />
              </div>
            </motion.div>
          </Dialog.Popup>
        ) : null}
      </Dialog.Portal>
    </Dialog.Root>
  );
}

type InfoItemProps = {
  icon: React.ReactNode;
  label: string;
  children: React.ReactNode;
};

function InfoItem({ icon, label, children }: InfoItemProps) {
  return (
    <div className="flex items-center gap-3">
      <span className="inline-flex size-10 items-center justify-center rounded-2xl bg-surface text-brand">
        {icon}
      </span>
      <div>
        <p className="text-xs font-bold text-muted">{label}</p>
        <p className="mt-1 text-sm font-black text-foreground">{children}</p>
      </div>
    </div>
  );
}
