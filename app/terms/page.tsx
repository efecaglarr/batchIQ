import type { Metadata } from "next";
import PageShell from "@/components/PageShell";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Waitlist-stage terms for BatchIQ.",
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

export default function TermsPage() {
  return (
    <PageShell eyebrow="Legal" title="Terms of Service">
      {/* PLACEHOLDER TERMS — waitlist-stage only. Have a lawyer review and
          replace this before real launch or before any paid service exists. */}
      <p className="text-sm leading-relaxed text-ink-soft">
        These terms cover the BatchIQ waitlist site only. There is no product
        to buy yet, so these are deliberately short.
      </p>

      <Section title="What this site is">
        <p>
          BatchIQ is pre-launch. This site exists to collect interest for early
          access. No service is currently provided, and nothing on this site is
          an offer to sell one.
        </p>
      </Section>

      <Section title="What joining the waitlist means">
        <p>
          Joining the waitlist creates no purchase obligation for you and no
          delivery obligation for us. It means one thing: we may contact you by
          email about BatchIQ early access. You can ask to be removed at any
          time.
        </p>
      </Section>

      <Section title="No warranties">
        <p>
          The site and any pre-launch materials are provided as-is. Product
          descriptions reflect what we are building and may change before
          launch.
        </p>
      </Section>

      <Section title="Contact">
        <p>
          Questions about these terms:{" "}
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
