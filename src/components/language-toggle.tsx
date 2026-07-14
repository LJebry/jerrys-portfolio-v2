"use client";

import { PremiumToggle } from "@/components/ui/bouncy-toggle";
import { useLanguage } from "@/lib/language";

export function LanguageToggle() {
  const { language, setLanguage, t } = useLanguage();
  const isSpanish = language === "es";

  return (
    <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 font-display text-xs uppercase tracking-[0.16em] text-secondary">
      <span
        className={[
          "justify-self-end",
          isSpanish ? "text-secondary" : "text-foreground",
        ].join(" ")}
      >
        EN
      </span>
      <PremiumToggle
        checked={isSpanish}
        onChange={(checked) => setLanguage(checked ? "es" : "en")}
        ariaLabel={t.toggle.aria}
      />
      <span
        className={[
          "justify-self-start",
          isSpanish ? "text-foreground" : "text-secondary",
        ].join(" ")}
      >
        ES <span className="hidden text-secondary/75 sm:inline">(EC)</span>
      </span>
    </div>
  );
}
