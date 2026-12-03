import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const [theme, setTheme] = useState<"dark" | "light">(() => {
    try {
      const saved = localStorage.getItem("portfolio-theme");
      if (saved === "dark" || saved === "light") return saved;
    } catch {
      // The theme remains usable when browser storage is disabled.
    }
    return window.matchMedia?.("(prefers-color-scheme: light)").matches
      ? "light"
      : "dark";
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.classList.toggle("dark", theme === "dark");
    try {
      localStorage.setItem("portfolio-theme", theme);
    } catch {
      // Storage is optional; the selected theme still applies for this visit.
    }
  }, [theme]);

  return (
    <button
      type="button"
      className="theme-toggle"
      aria-label={`Ativar tema ${theme === "dark" ? "claro" : "escuro"}`}
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
    >
      <span className="theme-swatch" aria-hidden="true" />
      <span>TEMA: {theme === "dark" ? "ESCURO" : "CLARO"}</span>
      <span aria-hidden="true">↗</span>
    </button>
  );
}

