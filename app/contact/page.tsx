import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import PageShell from "@/components/PageShell";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with the BatchIQ team.",
};

export default function ContactPage() {
  return (
    <PageShell eyebrow="Contact" title="Talk to us.">
      <p className="text-sm leading-relaxed text-ink-soft">
        Questions about BatchIQ, your data, or whether your process fits —
        send a message below, or email us directly at{" "}
        {/* {{CONTACT_EMAIL_PLACEHOLDER}} — replace with the real inbox before
            launch (also used in the footer and legal pages). */}
        <a
          href="mailto:hello@batchiq.example"
          className="font-medium text-signal hover:text-signal-deep"
        >
          hello@batchiq.example
        </a>
        . We read everything.
      </p>
      <div className="mt-8">
        <ContactForm />
      </div>
    </PageShell>
  );
}
