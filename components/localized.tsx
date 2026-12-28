"use client";

import { useSite } from "@/components/site-provider";

export function Localized({ en, ar }: { en: React.ReactNode; ar: React.ReactNode }) {
  const { locale } = useSite();
  return <>{locale === "en" ? en : ar}</>;
}