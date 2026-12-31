"use client";
import GoogleText from "@/app/shared/GoogleText";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

export type Locale = "en" | "ar";
type Direction = "ltr" | "rtl";

type LanguageContextValue = {
  locale: Locale;
  dir: Direction;
  isArabic: boolean;
  isGoogleTranslated: boolean;
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
  setIsGoogleTranslated: (translated: boolean) => void;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>("ar");
  const [isGoogleTranslated, setIsGoogleTranslated] = useState(true);
  const dir: Direction = locale === "ar" ? "rtl" : "ltr";

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = dir;
    document.title =
      locale === "ar"
        ? "أجير | التحقق من تصريح أجير"
        : "Ajir | Check Ajir Permit";
  }, [locale, dir]);

  function toggleLocale() {
    setLocale((current) => (current === "ar" ? "en" : "ar"));
  }

  return (
    <LanguageContext.Provider
      value={{
        locale,
        dir,
        isArabic: locale === "ar",
        isGoogleTranslated,
        setLocale,
        toggleLocale,
        setIsGoogleTranslated,
      }}
    >
      <div lang={locale} dir={dir}>
        {children}
      </div>
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error("useLanguage must be used inside LanguageProvider.");
  }

  return context;
}
export function T({
  en,
  ar,
  className,
}: {
  en: string;
  ar: string;
  className?: string;
}) {
  const { locale, isGoogleTranslated } = useLanguage();

  if (!isGoogleTranslated) {
    return <span className={className}>{locale === "ar" ? ar : en}</span>;
  }

  return (
    <GoogleText
      text={en}
      target={locale}
      fallback={locale === "ar" ? ar : en}
      className={className}
    />
  );
}
