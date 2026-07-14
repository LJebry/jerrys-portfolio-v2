"use client";

import { ProjectCards } from "@/components/ui/animated-project-cards";
import { useLanguage } from "@/lib/language";

export function ExperienceSection() {
  const { t } = useLanguage();
  const experiences = [
    {
      id: "brooklyn-college",
      title: t.experience.items.brooklyn.title,
      pricePerHour: t.experience.items.brooklyn.subtitle,
      status: "Paid" as const,
      categories: [
        "Data Structures",
        "Algorithms",
        "Web Applications",
        "Computer Architecture",
      ],
      description: t.experience.items.brooklyn.description,
      location: "Brooklyn, NY",
      timeAgo: t.experience.items.brooklyn.expected,
      logoColor: "bg-accent",
      logoIcon: "BC",
    },
    {
      id: "sports-excitement",
      title: t.experience.items.sports.title,
      pricePerHour: t.experience.items.sports.subtitle,
      status: "Not Paid" as const,
      categories: [
        "TypeScript",
        "React",
        "Next.js",
        "Tailwind CSS",
        "shadcn/ui",
        "Axios",
        "Zustand",
        "REST APIs",
        "Prisma ORM",
        "PostgreSQL",
      ],
      description: [...t.experience.items.sports.bullets],
      location: "Queens, NY",
      timeAgo: "Jun 2025 - Dec 2025",
      logoColor: "bg-background",
      logoIcon: "SE",
    },
    {
      id: "unadat",
      title: t.experience.items.unadat.title,
      pricePerHour: t.experience.items.unadat.subtitle,
      status: "Not Paid" as const,
      categories: ["HTML", "CSS", "JavaScript", "PHP", "SQL"],
      description: [...t.experience.items.unadat.bullets],
      location: "Remote, NY",
      timeAgo: "Jun 2025 - Aug 2025",
      logoColor: "bg-background",
      logoIcon: "U",
    },
    {
      id: "deo-mwano",
      title: t.experience.items.deo.title,
      pricePerHour: t.experience.items.deo.subtitle,
      status: "Not Paid" as const,
      categories: ["HTML", "CSS", "JavaScript", "Ruby on Rails", "Git"],
      description: [...t.experience.items.deo.bullets],
      location: "Remote, NY",
      timeAgo: "Jun 2024 - Aug 2024",
      logoColor: "bg-background",
      logoIcon: "DM",
    },
  ];

  return (
    <section id="experience" className="py-14 sm:py-16 lg:py-20">
      <div className="mb-10 flex items-center gap-4">
        <p className="font-display text-sm uppercase tracking-[0.28em] text-accent">
          {t.experience.eyebrow}
        </p>
        <div className="h-px w-24 bg-secondary/25" />
      </div>

      <div className="grid gap-10 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] lg:gap-16">
        <div>
          <h1 className="font-display text-5xl font-semibold uppercase leading-none text-foreground sm:text-6xl lg:text-7xl">
            {t.experience.title[0]}
            <span className="block text-accent">{t.experience.title[1]}</span>
          </h1>
          <p className="mt-8 max-w-xl text-xl leading-9 text-secondary sm:text-2xl sm:leading-10">
            {t.experience.intro}
          </p>
        </div>

        <div className="relative z-10 border border-secondary/25 bg-surface px-5 py-2">
          <ProjectCards
            projects={experiences}
            labels={{
              active: t.experience.active,
              past: t.experience.past,
              expand: t.experience.expand,
              collapse: t.experience.collapse,
            }}
          />
        </div>
      </div>
    </section>
  );
}
