import { AboutSection } from "@/components/about-section";
import { LocalizedFooter } from "@/components/localized-footer";
import { SiteHeader } from "@/components/site-header";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Jerry Robayo",
  description:
    "Learn about Jerry Robayo's background, skills, education, and software engineering goals.",
};

export default function AboutMePage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <section className="mx-auto flex min-h-screen w-full max-w-6xl flex-col px-6 py-6 sm:px-10 lg:px-12">
        <SiteHeader />

        <AboutSection />

        <LocalizedFooter variant="about" />
      </section>
    </main>
  );
}
