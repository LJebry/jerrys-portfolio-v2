import { GallerySection } from "@/components/gallery-section";
import { LocalizedFooter } from "@/components/localized-footer";
import { SiteHeader } from "@/components/site-header";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Gallery | Jerry Robayo",
  description:
    "Visual notes, story-style highlights, and gallery moments from Jerry Robayo.",
};

export default function GalleryPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <section className="mx-auto flex min-h-screen w-full max-w-6xl flex-col px-6 py-6 sm:px-10 lg:px-12">
        <SiteHeader />

        <GallerySection />

        <LocalizedFooter variant="gallery" />
      </section>
    </main>
  );
}
