"use client";

import { useEffect, useState } from "react";

type Locale = "en" | "ar";
type TranslationResponse = { text?: string; error?: string };
type TranslationState = { key: string; value: string };

const translations = new Map<string, Promise<string>>();

function requestTranslation(text: string, target: Locale): Promise<string> {
  const key = `${target}:${text}`;
  const cached = translations.get(key);
  if (cached) return cached;

  const pending = fetch("/api/translate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text, target }),
  }).then(async (response) => {
    const result = (await response.json()) as TranslationResponse;
    if (!response.ok || !result.text) {
      throw new Error(result.error ?? "Translation failed");
    }
    return result.text;
  });

  translations.set(key, pending);
  pending.catch(() => translations.delete(key));
  return pending;
}

export default function GoogleText({
  text,
  target,
  fallback,
  className,
}: {
  text: string;
  target: Locale;
  fallback?: string;
  className?: string;
}) {
  const key = `${target}:${text}`;
  const [translation, setTranslation] = useState<TranslationState | null>(null);
  const display =
    translation?.key === key ? translation.value : (fallback ?? text);

  useEffect(() => {
    let active = true;

    requestTranslation(text, target)
      .then((translated) => {
        if (active) setTranslation({ key, value: translated });
      })
      .catch(() => {
        // The render fallback remains visible if Google is unavailable.
      });

    return () => {
      active = false;
    };
  }, [key, target, text]);

  return (
    <span
      className={className}
      lang={target}
      dir={target === "ar" ? "rtl" : "ltr"}
    >
      {display}
    </span>
  );
}
