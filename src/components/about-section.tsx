"use client";

import { ArrowDownToLine, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { GraduationCountdown } from "@/components/graduation-countdown";
import { useLanguage } from "@/lib/language";

const skillGroups = [
  {
    label: "Languages",
    items: ["JavaScript", "TypeScript", "C++", "SQL", "HTML", "CSS"],
  },
  {
    label: "Frontend",
    items: ["React", "Next.js", "Tailwind CSS", "shadcn/ui"],
  },
  {
    label: "Backend",
    items: ["Node.js", "Express", "REST APIs"],
  },
  {
    label: "Tools & Tech",
    items: [
      "Git",
      "GitHub",
      "GitLab",
      "Axios",
      "JWT Auth",
      "Zustand",
      "Zod",
      "Prisma ORM",
      "PostgreSQL",
    ],
  },
  {
    label: "Other",
    items: [
      "Responsive Design",
      "API Integration",
      "Debugging",
      "Agile Collaboration",
    ],
  },
];

export function AboutSection() {
  const { t } = useLanguage();

  return (
    <section id="about-me" className="py-14 sm:py-16 lg:py-20">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_360px] lg:items-start lg:gap-14">
        <div className="min-w-0">
          <div className="mb-9 flex items-center gap-4">
            <p className="font-display text-sm uppercase tracking-[0.28em] text-accent">
              {t.about.eyebrow}
            </p>
            <div className="h-px w-24 bg-secondary/25" />
          </div>

          <h1 className="font-display text-6xl font-semibold uppercase leading-none text-foreground sm:text-7xl lg:text-8xl">
            {t.about.title[0]}
            <span className="block text-accent">{t.about.title[1]}</span>
          </h1>

          <p className="mt-8 max-w-4xl text-2xl leading-10 text-foreground sm:text-3xl sm:leading-[1.45]">
            {t.about.intro}
          </p>

          <div className="mt-10 border border-secondary/25 bg-surface/45 p-5">
            <div className="mb-4 flex items-center gap-3">
              <span className="size-3 rounded-full border border-accent bg-accent/70" />
              <p className="font-display text-sm uppercase tracking-[0.24em] text-accent">
                {t.about.now}
              </p>
            </div>
            <p className="text-base leading-7 text-secondary sm:text-lg sm:leading-8">
              {t.about.nowText}
            </p>
          </div>

          <div className="mt-12 grid gap-8 text-base leading-8 text-secondary sm:text-lg sm:leading-9">
            <p>
              {t.about.bodyOne}
            </p>

            <p id="experience">
              {t.about.bodyTwo}
            </p>
          </div>

        </div>

        <div className="lg:mt-24">
          <aside className="border border-secondary/25 bg-surface/70 p-6">
            <dl className="grid gap-5">
              {t.about.profile.map(([label, value]) => (
                <div key={label} className="grid grid-cols-[92px_1fr] gap-4">
                  <dt className="font-display text-xs uppercase tracking-[0.22em] text-secondary/70">
                    {label}
                  </dt>
                  <dd className="text-base text-foreground">{value}</dd>
                </div>
              ))}
              <div className="grid grid-cols-[92px_1fr] gap-4">
                <dt className="font-display text-xs uppercase tracking-[0.22em] text-secondary/70">
                  {t.about.graduation}
                </dt>
                <dd className="space-y-1.5">
                  <div className="text-base font-medium text-foreground">
                    <GraduationCountdown />
                  </div>
                  <span className="block text-sm leading-6 text-secondary">
                    {t.about.graduationDate}
                  </span>
                </dd>
              </div>
            </dl>

            <div
              id="contact"
              className="mt-7 border-t border-secondary/25 pt-6"
            >
              <p className="font-display text-xs uppercase tracking-[0.22em] text-secondary/70">
                {t.about.links}
              </p>
              <div className="mt-4 flex flex-wrap gap-4 text-base text-foreground">
                <a
                  href="https://github.com/LJebry"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 border-b border-secondary/35 transition-colors hover:border-accent hover:text-accent"
                >
                  GitHub <ArrowUpRight className="size-4" />
                </a>
                <a
                  href="https://www.linkedin.com/in/jerry-robayo"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 border-b border-secondary/35 transition-colors hover:border-accent hover:text-accent"
                >
                  LinkedIn <ArrowUpRight className="size-4" />
                </a>
              </div>
            </div>

            <Link
              href="/jerry-robayo-resume.pdf"
              download
              className="mt-8 inline-flex w-full items-center justify-center gap-3 border border-accent px-5 py-4 font-display text-sm uppercase tracking-[0.18em] text-foreground transition-colors hover:bg-accent"
            >
              {t.about.resume}
              <ArrowDownToLine className="size-4" />
            </Link>
          </aside>

          <div id="projects" className="mt-6">
            <p className="font-display text-xs uppercase tracking-[0.22em] text-secondary/70">
              {t.about.skills}
            </p>
            <div className="mt-4 grid gap-4">
              {skillGroups.map((group) => (
                <div
                  key={group.label}
                  className="border border-secondary/25 bg-background p-4"
                >
                  <p className="font-display text-xs uppercase tracking-[0.18em] text-accent">
                    {group.label}
                  </p>
                  <p className="mt-2 text-sm leading-6 text-foreground">
                    {group.items.join(", ")}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
