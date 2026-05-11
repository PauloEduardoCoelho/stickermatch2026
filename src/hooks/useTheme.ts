import { useEffect, useState } from "react";
import type { ThemeMode } from "../types";
import { loadTheme, saveTheme } from "../utils/storage";

export function useTheme() {
  const [theme, setTheme] = useState<ThemeMode>(() => loadTheme());

  useEffect(() => {
    saveTheme(theme);
  }, [theme]);

  return {
    theme,
    isDark: theme === "dark",
    toggleTheme: () => setTheme((current) => (current === "dark" ? "light" : "dark"))
  };
}
