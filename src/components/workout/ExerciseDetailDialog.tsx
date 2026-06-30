"use client";

import { Dialog } from "@base-ui-components/react/dialog";
import { motion } from "motion/react";
import { Dumbbell, Gauge, Timer } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { MetricPill } from "@/components/ui/MetricPill";
import { MuscleChip } from "@/components/ui/MuscleChip";
import { formatRest, toPersianNumber, type Exercise } from "@/features/workout";

type ExerciseDetailDialogProps = {
  exercise: Exercise | null;
  open: boolean;
  onClose: () => void;
  onClosed: () => void;
};

export function ExerciseDetailDialog({
  exercise,
  open,
  onClose,
  onClosed,
}: ExerciseDetailDialogProps) {
  return (
    <Dialog.Root
      key={exercise?.id ?? "exercise-detail"}
      open={open && Boolean(exercise)}
      onOpenChange={(nextOpen) => {
        if (!nextOpen) {
          onClose();
        }
      }}
      onOpenChangeComplete={(nextOpen) => {
        if (!nextOpen) {
          onClosed();
        }
      }}
    >
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-40 bg-slate-950/45 backdrop-blur-sm transition-opacity duration-300 data-[ending-style]:opacity-0 data-[starting-style]:opacity-0" />
        {exercise ? (
          <Dialog.Popup
            className="fixed inset-x-0 bottom-0 z-50 mx-auto flex max-h-[92dvh] w-full max-w-3xl overflow-hidden rounded-t-[34px] border border-border bg-surface shadow-[var(--app-shadow)] outline-none md:inset-y-10 md:bottom-auto md:w-[min(760px,calc(100vw-48px))] md:rounded-[34px]"
            initialFocus={false}
          >
            <motion.div
              initial={{ y: 44, scale: 0.985, opacity: 0 }}
              animate={{ y: 0, scale: 1, opacity: 1 }}
              transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
              className="flex max-h-[92dvh] min-h-0 w-full flex-col"
            >
              <div className="min-h-0 flex-1 overflow-y-auto px-4 pb-6 pt-4 md:px-5 md:pt-5">
                <motion.div
                  initial={{ scaleX: 0.45, opacity: 0 }}
                  animate={{ scaleX: 1, opacity: 1 }}
                  transition={{ delay: 0.08, duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="mx-auto mb-4 h-1.5 w-16 rounded-full bg-border md:hidden"
                />

                <div className="text-center">
                  <Dialog.Title className="mx-auto max-w-full text-balance px-2 text-2xl font-black leading-9 text-foreground [overflow-wrap:anywhere] md:text-3xl">
                    {exercise.title}
                  </Dialog.Title>
                  <Dialog.Description
                    dir="ltr"
                    className="mx-auto mt-1 block w-full max-w-full truncate text-center text-sm font-semibold text-muted"
                  >
                    {exercise.englishName}
                  </Dialog.Description>
                </div>

                <motion.div
                  initial={{ y: 16, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.08, duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
                  className="mt-5 overflow-hidden rounded-[28px] border border-border bg-surface-2"
                >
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
                </motion.div>

                <motion.div
                  initial={{ y: 12, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.14, duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                  className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4"
                >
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
                </motion.div>

                <motion.div
                  initial={{ y: 12, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.18, duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                  className="mt-5 grid gap-3 rounded-[26px] border border-border bg-background-elevated p-4 sm:grid-cols-3"
                >
                  <InfoItem icon={<Dumbbell size={18} />} label="تجهیزات">
                    {exercise.equipment ?? "بدون تجهیزات"}
                  </InfoItem>
                  <InfoItem icon={<Gauge size={18} />} label="سطح">
                    {exercise.difficulty ?? "عمومی"}
                  </InfoItem>
                  <InfoItem icon={<Timer size={18} />} label="استراحت">
                    {formatRest(exercise.restSeconds)}
                  </InfoItem>
                </motion.div>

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
                    <h3 className="text-sm font-black text-accent">
                      نکته اجرای حرکت
                    </h3>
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
              </div>

              <div className="shrink-0 border-t border-border bg-surface/95 p-4 shadow-[0_-18px_44px_rgb(15_117_109_/_0.08)] backdrop-blur md:p-5">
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
