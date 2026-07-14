import { ExperienceSection } from "@/components/experience-section";
import { LocalizedFooter } from "@/components/localized-footer";
import { SiteHeader } from "@/components/site-header";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Experience | Jerry Robayo",
  description:
    "Software engineering experience, internships, and technical work by Jerry Robayo.",
};

export default function ExperiencePage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <section className="mx-auto flex min-h-screen w-full max-w-6xl flex-col px-6 py-6 sm:px-10 lg:px-12">
        <SiteHeader />

        <ExperienceSection />

        <LocalizedFooter variant="experience" />
      </section>
    </main>
  );
}
