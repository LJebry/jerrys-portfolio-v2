"use client";

import { FormEvent, useState } from "react";
import { SendIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useLanguage } from "@/lib/language";

export function ContactForm() {
  const [status, setStatus] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { t } = useLanguage();

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);
    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const message = String(formData.get("message") || "").trim();

    if (!name || !email || !message) {
      setStatus(t.contact.form.required);
      return;
    }

    setIsSubmitting(true);
    setStatus(t.contact.form.loading);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, email, message }),
      });
      const result = (await response.json()) as { error?: string };

      if (!response.ok) {
        setStatus(result.error || t.contact.form.failed);
        return;
      }

      form.reset();
      setStatus(t.contact.form.sent);
    } catch {
      setStatus(t.contact.form.network);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="w-full space-y-4">
      <div className="flex flex-col gap-2">
        <Label htmlFor="name">{t.contact.form.name}</Label>
        <Input
          id="name"
          name="name"
          type="text"
          autoComplete="name"
          disabled={isSubmitting}
        />
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="email">{t.contact.form.email}</Label>
        <Input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          disabled={isSubmitting}
        />
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="message">{t.contact.form.message}</Label>
        <Textarea id="message" name="message" disabled={isSubmitting} />
      </div>
      <Button className="w-full gap-3" type="submit" disabled={isSubmitting}>
        {isSubmitting ? t.contact.form.sending : t.contact.form.send}
        <SendIcon className="size-4" />
      </Button>
      {status ? <p className="text-sm text-secondary">{status}</p> : null}
    </form>
  );
}
