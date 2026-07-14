"use client";

import { useLanguage } from "@/lib/language";

export function HomeFooter() {
  const { t } = useLanguage();

  return (
    <footer className="flex flex-col gap-3 border-t border-secondary/35 pt-5 text-sm text-secondary sm:flex-row sm:items-center sm:justify-between">
      <p>{t.homeFooter.left}</p>
      <a
        href="https://www.buymeacoffee.com/jerry.robayo"
        target="_blank"
        rel="noreferrer"
        className="transition-colors hover:text-accent"
      >
        {t.homeFooter.right}
      </a>
    </footer>
  );
}
