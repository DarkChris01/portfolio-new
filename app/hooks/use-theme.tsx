"use client";

import { createContext, useContext, useEffect, useState } from "react";

type Theme = "system" | "light" | "dark";

export const ThemeContext = createContext<{
  theme: Theme;
  toggleTheme: () => void;
}>({ theme: "system", toggleTheme: () => { } });

export default function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<Theme>("system");

  useEffect(() => {
    const th = localStorage.getItem("tp-theme");
    if (th === "light" || th === "dark") setThemeState(th);
    if (th) document.documentElement.setAttribute("data-theme", th);
  }, []);

  const toggleTheme = () => {
    setThemeState((t) => (t === "dark" ? "light" : "dark"));
    const root = document.documentElement;
    root.setAttribute("data-theme", theme);
    localStorage.setItem("tp-theme", theme)
  }

  return <ThemeContext.Provider value={{ theme, toggleTheme }}>{children}</ThemeContext.Provider>;
}


export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
};