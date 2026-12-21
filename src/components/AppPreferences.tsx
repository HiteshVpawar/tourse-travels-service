"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { type Language, localeForLanguage, translate } from "@/lib/i18n";

type Theme = "light" | "dark";
type Preferences = {
  language: Language;
  theme: Theme;
  setLanguage: (language: Language) => void;
  setTheme: (theme: Theme) => void;
  t: typeof translate;
  locale: string;
};

const PreferencesContext = createContext<Preferences | null>(null);

export default function AppPreferences({ children }: Readonly<{ children: React.ReactNode }>) {
  const [language, setLanguage] = useState<Language>("en");
  const [theme, setTheme] = useState<Theme>("light");
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const savedLanguage = window.localStorage.getItem("raje-language");
    const savedTheme = window.localStorage.getItem("raje-theme");
    const nextLanguage: Language = savedLanguage === "hi" || savedLanguage === "mr" || savedLanguage === "en" ? savedLanguage : "en";
    const nextTheme: Theme = savedTheme === "dark" || savedTheme === "light"
      ? savedTheme
      : window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";

    setLanguage(nextLanguage);
    setTheme(nextTheme);
    setIsReady(true);
  }, []);

  useEffect(() => {
    if (!isReady) return;
    document.documentElement.lang = language;
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem("raje-language", language);
    window.localStorage.setItem("raje-theme", theme);
  }, [isReady, language, theme]);

  const value = useMemo(() => ({ language, theme, setLanguage, setTheme, t: translate, locale: localeForLanguage[language] }), [language, theme]);
  return <PreferencesContext.Provider value={value}>{children}</PreferencesContext.Provider>;
}

export function usePreferences() {
  const context = useContext(PreferencesContext);
  if (!context) throw new Error("usePreferences must be used within AppPreferences");
  return context;
}
