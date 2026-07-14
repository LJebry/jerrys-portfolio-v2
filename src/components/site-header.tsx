"use client";

import { useLanguage } from "@/lib/language";
import NavMenu from "@/components/ui/menu-hover-effects";
import { PremiumToggle } from "@/components/ui/bouncy-toggle";

export function SiteHeader() {
  const { language, setLanguage, t } = useLanguage();
  const isSpanish = language === "es";

  return (
    <header className="flex flex-col gap-4 border-b border-secondary/35 pb-5">
      <div className="flex justify-end">
        <div className="flex items-center gap-2 font-display text-xs uppercase tracking-[0.16em] text-secondary">
          <span className={isSpanish ? "text-secondary" : "text-foreground"}>
            EN
          </span>
          <PremiumToggle
            checked={isSpanish}
            onChange={(checked) => setLanguage(checked ? "es" : "en")}
            ariaLabel={t.toggle.aria}
          />
          <span className={isSpanish ? "text-foreground" : "text-secondary"}>
            ES
          </span>
          <span className="hidden text-secondary/75 sm:inline">(EC)</span>
        </div>
      </div>
      <NavMenu />
    </header>
  );
}
