"use client";

import { LanguageToggle } from "@/components/language-toggle";
import { useLanguage } from "@/lib/language";

export function HomeFooter() {
  const { t } = useLanguage();

  return (
    <footer className="grid gap-4 border-t border-secondary/35 pt-5 text-sm text-secondary sm:grid-cols-[1fr_auto_1fr] sm:items-center">
      <p className="text-center sm:text-left">{t.homeFooter.left}</p>
      <LanguageToggle />
      <a
        href="https://www.buymeacoffee.com/jerry.robayo"
        target="_blank"
        rel="noreferrer"
        className="text-center transition-colors hover:text-accent sm:text-right"
      >
        {t.homeFooter.right}
      </a>
    </footer>
  );
}
