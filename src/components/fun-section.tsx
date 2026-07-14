"use client";

import { WordleGame } from "@/components/wordle-game";
import { useLanguage } from "@/lib/language";

export function FunSection() {
  const { t } = useLanguage();

  return (
    <section id="fun" className="py-10 sm:py-12 lg:py-14">
      <div className="mb-8 flex items-center gap-4">
        <p className="font-display text-sm uppercase tracking-[0.28em] text-accent">
          {t.fun.eyebrow}
        </p>
        <div className="h-px w-24 bg-secondary/25" />
      </div>

      <div className="grid gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(360px,1fr)] lg:gap-10 xl:grid-cols-[minmax(0,0.7fr)_minmax(0,1fr)] xl:gap-14">
        <div>
          <h1 className="font-display text-6xl font-semibold uppercase leading-none text-foreground sm:text-7xl lg:text-7xl xl:text-8xl">
            {t.fun.title[0]}{" "}
            <span className="block text-accent">{t.fun.title[1]}</span>
          </h1>
          <p className="mt-6 max-w-xl text-xl leading-9 text-secondary sm:text-2xl sm:leading-10">
            {t.fun.intro}
          </p>
          <p className="mt-6 max-w-lg text-sm leading-7 text-secondary">
            {t.fun.note}
          </p>
          <p className="mt-3 max-w-lg font-display text-xs uppercase tracking-[0.16em] text-accent">
            {t.fun.disclaimer}
          </p>
        </div>

        <WordleGame />
      </div>
    </section>
  );
}
