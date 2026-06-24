import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Locale } from "@/i18n/translations";
import { translations } from "@/i18n/translations";

interface LanguageState {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: () => typeof translations["es"];
}

export const useLanguageStore = create<LanguageState>()(
  persist(
    (set, get) => ({
      locale: "es" as Locale,
      setLocale: (locale: Locale) => set({ locale }),
      t: () => translations[get().locale],
    }),
    {
      name: "sushi-mon-locale",
      partialize: (state) => ({ locale: state.locale }),
    }
  )
);
