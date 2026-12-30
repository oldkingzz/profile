"use client";

import { createContext, useContext, useEffect, useMemo, useSyncExternalStore } from "react";

export type Language = "en" | "zh";
export type LocalizedText = Record<Language, string>;

type LanguageContextValue = {
  language: Language;
  setLanguage: (language: Language) => void;
  toggleLanguage: () => void;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function localize(text: LocalizedText, language: Language) {
  return text[language];
}

// 选过的语言存在浏览器里，换页以后还记得。存不了的时候只在当前页有效。
const storageKey = "language";
const listeners = new Set<() => void>();
let current: Language | null = null;

function readLanguage(): Language {
  if (current === null) {
    try {
      current = window.localStorage.getItem(storageKey) === "zh" ? "zh" : "en";
    } catch {
      current = "en";
    }
  }
  return current;
}

function setLanguage(next: Language) {
  current = next;
  try {
    window.localStorage.setItem(storageKey, next);
  } catch {
    // 浏览器不让存，忽略。
  }
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const language = useSyncExternalStore<Language>(subscribe, readLanguage, () => "en");

  useEffect(() => {
    document.documentElement.lang = language === "en" ? "en" : "zh-CN";
  }, [language]);

  const value = useMemo<LanguageContextValue>(
    () => ({
      language,
      setLanguage,
      toggleLanguage: () => setLanguage(language === "en" ? "zh" : "en"),
    }),
    [language],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used within LanguageProvider");
  return context;
}
