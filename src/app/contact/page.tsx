import { ContactSection } from "@/components/contact-section";
import { LocalizedFooter } from "@/components/localized-footer";
import { SiteHeader } from "@/components/site-header";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Jerry Robayo",
  description:
    "Contact Jerry Robayo about software engineering roles, projects, and collaboration.",
};

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <section className="mx-auto flex min-h-screen w-full max-w-6xl flex-col px-6 py-6 sm:px-10 lg:px-12">
        <SiteHeader />

        <ContactSection />

        <LocalizedFooter variant="contact" />
      </section>
    </main>
  );
}
