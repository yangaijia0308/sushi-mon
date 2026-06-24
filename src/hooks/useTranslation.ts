import { useLanguageStore } from "@/store/language";

export function useTranslation() {
  const locale = useLanguageStore((s) => s.locale);
  const t = useLanguageStore((s) => s.t);
  return { locale, t: t() };
}
