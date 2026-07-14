"use client";

import { MailIcon, MapPinIcon, UserRoundIcon } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { ContactCard } from "@/components/ui/contact-card";
import { useLanguage } from "@/lib/language";

export function ContactSection() {
  const { t } = useLanguage();

  return (
    <section id="contact" className="py-14 sm:py-16 lg:py-20">
      <div className="mb-10 flex items-center gap-4">
        <p className="font-display text-sm uppercase tracking-[0.28em] text-accent">
          {t.contact.eyebrow}
        </p>
        <div className="h-px w-24 bg-secondary/25" />
      </div>

      <ContactCard
        title={t.contact.title}
        description={t.contact.description}
        contactInfo={[
          {
            icon: MailIcon,
            label: t.contact.labels.email,
            value: "jerryrobayo1130@gmail.com",
          },
          {
            icon: MapPinIcon,
            label: t.contact.labels.based,
            value: "New York, NY",
          },
          {
            icon: UserRoundIcon,
            label: t.contact.labels.focus,
            value: t.contact.focus,
            className: "sm:col-span-2 xl:col-span-1",
          },
        ]}
      >
        <ContactForm />
      </ContactCard>
    </section>
  );
}
