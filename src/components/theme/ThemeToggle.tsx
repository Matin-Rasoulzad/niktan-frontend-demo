"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { Button } from "@/components/ui/Button";
import { cx } from "@/lib/format";

type Theme = "light" | "dark";

function getDocumentTheme(): Theme {
  if (typeof document === "undefined") {
    return "light";
  }

  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;

  try {
    localStorage.setItem("niktan-theme", theme);
  } catch {
    // Persisting the choice is best-effort; the visual state should still switch.
  }
}

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>(() => getDocumentTheme());
  const [pulseTheme, setPulseTheme] = useState<Theme | null>(null);

  useEffect(() => {
    if (!pulseTheme) {
      return;
    }

    const timer = window.setTimeout(() => setPulseTheme(null), 520);
    return () => window.clearTimeout(timer);
  }, [pulseTheme]);

  const isDark = theme === "dark";
  const Icon = isDark ? Sun : Moon;

  return (
    <>
      <Button
        type="button"
        variant="ghost"
        size="icon"
        aria-label="تغییر حالت نمایش"
        className={cx(
          "relative overflow-hidden border border-transparent transition-[background,color,border-color,box-shadow] duration-300",
          isDark
            ? "border-accent/25 bg-accent-soft text-accent shadow-[0_0_30px_rgb(242_193_78_/_0.16)]"
            : "bg-surface text-muted hover:text-brand",
        )}
        onClick={() => {
          const nextTheme = getDocumentTheme() === "dark" ? "light" : "dark";
          applyTheme(nextTheme);
          setTheme(nextTheme);
          setPulseTheme(nextTheme);
        }}
      >
        <motion.span
          aria-hidden="true"
          className={cx(
            "absolute inset-1 rounded-[18px]",
            isDark ? "bg-accent/10" : "bg-brand/0",
          )}
          animate={{
            scale: pulseTheme ? [0.6, 1.18, 1] : 1,
            opacity: isDark ? 1 : 0,
          }}
          transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
        />
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={theme}
            aria-hidden="true"
            className="relative z-10 inline-flex"
            initial={{ rotate: -75, scale: 0.55, opacity: 0 }}
            animate={{ rotate: 0, scale: 1, opacity: 1 }}
            exit={{ rotate: 75, scale: 0.55, opacity: 0 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
          >
            <Icon size={18} strokeWidth={2.2} />
          </motion.span>
        </AnimatePresence>
      </Button>

      <AnimatePresence>
        {pulseTheme ? (
          <motion.span
            aria-hidden="true"
            className={cx(
              "pointer-events-none fixed inset-0 z-[60]",
              pulseTheme === "dark"
                ? "bg-[radial-gradient(circle_at_50%_35%,rgb(242_193_78_/_0.28),transparent_36%),linear-gradient(180deg,rgb(15_117_109_/_0.14),transparent)]"
                : "bg-[radial-gradient(circle_at_50%_35%,rgb(255_255_255_/_0.55),transparent_34%),linear-gradient(180deg,rgb(217_243_239_/_0.28),transparent)]",
            )}
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 0] }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.52, ease: "easeOut" }}
          />
        ) : null}
      </AnimatePresence>
    </>
  );
}
