"use client";

import { SunMoon } from "lucide-react";
import { Button } from "@/components/ui/Button";

type Theme = "light" | "dark";

function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;

  try {
    localStorage.setItem("niktan-theme", theme);
  } catch {
    // Persisting the choice is best-effort; the visual state should still switch.
  }
}

export function ThemeToggle() {
  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      aria-label="تغییر حالت نمایش"
      onClick={() => {
        const currentTheme =
          document.documentElement.dataset.theme === "dark" ? "dark" : "light";
        applyTheme(currentTheme === "dark" ? "light" : "dark");
      }}
    >
      <SunMoon aria-hidden="true" size={18} strokeWidth={2.2} />
    </Button>
  );
}
