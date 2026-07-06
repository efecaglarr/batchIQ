import type { Metadata } from "next";
import Footer from "@/components/Footer";
import HowItWorks from "@/components/HowItWorks";
import Nav from "@/components/Nav";

export const metadata: Metadata = {
  title: "About",
  description:
    "Why BatchIQ exists: batch manufacturers stuck on Excel deserve quality analysis without an ERP project.",
};

export default function AboutPage() {
  return (
    <>
      <Nav />
      <main>
        <section className="border-b border-line">
          <div className="mx-auto max-w-page px-4 py-14 sm:px-6 sm:py-16">
            <p className="mb-3 font-mono text-xs uppercase tracking-widest text-ink-faint">
              About
            </p>
            <h1 className="max-w-2xl font-heading text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Quality analysis for plants that run on Excel.
            </h1>
            <div className="mt-8 max-w-2xl space-y-4 text-base leading-relaxed text-ink-soft">
              <p>
                Thousands of batch manufacturers — chemical, textile, food —
                track quality the same way: batch logs and lab results in
                Excel, maintained by people who know the process inside out.
                The patterns that predict a rejected batch are sitting in those
                files. But getting them out means an ERP project they
                can&rsquo;t budget or a data scientist they can&rsquo;t hire,
                so the data stays a filing cabinet instead of an early-warning
                system. BatchIQ exists to close that gap: read the spreadsheets
                as they are, return the analysis in plain language.
              </p>
              {/* {{FOUNDER_BLURB_PLACEHOLDER}} — one paragraph on who is
                  building BatchIQ and their background with batch quality
                  data. Real bio only; do not invent credentials. */}
            </div>
          </div>
        </section>
        <HowItWorks />
      </main>
      <Footer />
    </>
  );
}
