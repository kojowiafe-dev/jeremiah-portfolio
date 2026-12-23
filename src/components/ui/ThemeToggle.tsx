"use client";

import { Moon, Sun } from "lucide-react";

/** Switches between light and dark. The current theme lives on <html class="dark">, so icons swap in CSS. */
export function ThemeToggle({ className = "" }: { className?: string }) {
  const toggle = () => {
    const root = document.documentElement;
    root.classList.add("theme-switching");
    const dark = root.classList.toggle("dark");
    try {
      localStorage.setItem("theme", dark ? "dark" : "light");
    } catch {}
    window.setTimeout(() => root.classList.remove("theme-switching"), 450);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Toggle dark mode"
      className={`grid size-9 place-items-center rounded-full text-fg transition-colors hover:bg-card ${className}`}
    >
      <Sun className="hidden size-[18px] dark:block" strokeWidth={1.75} aria-hidden />
      <Moon className="size-[18px] dark:hidden" strokeWidth={1.75} aria-hidden />
    </button>
  );
}
