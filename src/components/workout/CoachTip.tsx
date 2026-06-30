import { Sparkles } from "lucide-react";

type CoachTipProps = {
  children: string;
};

export function CoachTip({ children }: CoachTipProps) {
  return (
    <aside className="surface rounded-[28px] bg-accent-soft/80 p-4 shadow-none md:p-5">
      <div className="flex items-start gap-3">
        <span className="mt-0.5 inline-flex size-10 shrink-0 items-center justify-center rounded-2xl bg-accent text-white">
          <Sparkles aria-hidden="true" size={18} strokeWidth={2.3} />
        </span>
        <div>
          <p className="text-xs font-black text-accent">نکته مربی</p>
          <p className="mt-1.5 text-sm leading-7 text-foreground md:text-base">
            {children}
          </p>
        </div>
      </div>
    </aside>
  );
}

