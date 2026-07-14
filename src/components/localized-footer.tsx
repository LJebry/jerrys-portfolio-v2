"use client";

import { LanguageToggle } from "@/components/language-toggle";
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
    <footer className="grid gap-4 border-t border-secondary/35 pt-5 text-sm text-secondary sm:grid-cols-[1fr_auto_1fr] sm:items-center">
      <p className="text-center sm:text-left">{left}</p>
      <LanguageToggle />
      <p className="text-center sm:text-right">{right}</p>
    </footer>
  );
}
