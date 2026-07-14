"use client";

import { useLanguage } from "@/lib/language";

type FooterVariant =
  | "about"
  | "contact"
  | "experience"
  | "fun"
  | "gallery"
  | "projects";

interface LocalizedFooterProps {
  variant: FooterVariant;
}

export function LocalizedFooter({ variant }: LocalizedFooterProps) {
  const { t } = useLanguage();
  const [left, right] = t.footers[variant];

  return (
    <footer className="flex flex-col gap-3 border-t border-secondary/35 pt-5 text-sm text-secondary sm:flex-row sm:items-center sm:justify-between">
      <p>{left}</p>
      <p>{right}</p>
    </footer>
  );
}
