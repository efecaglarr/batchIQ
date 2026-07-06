import type { Metadata } from "next";
import PageShell from "@/components/PageShell";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How BatchIQ collects, stores, and uses waitlist data.",
};

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-8 first:mt-0">
      <h2 className="font-heading text-xl font-semibold text-ink">{title}</h2>
      <div className="mt-3 space-y-3 text-sm leading-relaxed text-ink-soft">
        {children}
      </div>
    </section>
  );
}

export default function PrivacyPage() {
  return (
    <PageShell eyebrow="Legal" title="Privacy Policy">
      {/* PLACEHOLDER POLICY — written in plain language for the waitlist
          stage. Have a lawyer review and replace this before real launch. */}
      <p className="text-sm leading-relaxed text-ink-soft">
        This policy covers the BatchIQ waitlist site. It is written in plain
        language on purpose — if anything is unclear, ask us.
      </p>

      <Section title="What we collect">
        <p>
          When you join the waitlist, we collect your email address and, if you
          choose to provide them, your industry, company name, and company
          size. We also record a signup source (for example, the campaign link
          or referring site that brought you here) and a timestamp.
        </p>
        <p>
          If you use the contact form, we collect your email address and the
          message you send.
        </p>
        <p>We do not use analytics trackers or advertising cookies.</p>
      </Section>

      <Section title="Why we collect it">
        <p>
          For one purpose: to contact you about BatchIQ early access and to
          understand which industries and company sizes are asking for it, so
          we build the right pilots first.
        </p>
      </Section>

      <Section title="How it's stored">
        <p>
          Your data is stored in a PostgreSQL database hosted on Supabase,
          transferred over encrypted connections. Access is limited to the
          people building BatchIQ.
        </p>
      </Section>

      <Section title="What we don't do">
        <p>
          We do not sell your data. We do not share it with third parties. We
          do not add you to unrelated mailing lists or drip campaigns.
        </p>
      </Section>

      <Section title="Your rights">
        <p>
          You can ask us at any time to show you the data we hold about you,
          correct it, or delete it entirely. Deletion requests are honored
          without conditions — one email is enough.
        </p>
      </Section>

      <Section title="Contact">
        <p>
          For any privacy request, email{" "}
          <a
            href="mailto:hello@batchiq.example"
            className="font-medium text-signal hover:text-signal-deep"
          >
            hello@batchiq.example
          </a>
          .
        </p>
      </Section>
    </PageShell>
  );
}
