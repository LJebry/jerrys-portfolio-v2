import { FunSection } from "@/components/fun-section";
import { LocalizedFooter } from "@/components/localized-footer";
import { SiteHeader } from "@/components/site-header";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Fun | Jerry Robayo",
  description:
    "A daily Wordle-style play break from Jerry Robayo's portfolio.",
};

export default function FunPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <section className="mx-auto flex min-h-screen w-full max-w-6xl flex-col px-6 py-6 sm:px-10 lg:px-12">
        <SiteHeader />

        <FunSection />

        <LocalizedFooter variant="fun" />
      </section>
    </main>
  );
}
