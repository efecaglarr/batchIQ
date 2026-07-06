import SectionHeading from "@/components/SectionHeading";

const FAQ_ITEMS = [
  {
    question: "Do I need to change my Excel format?",
    answer:
      "No. BatchIQ is built to read production workbooks as they are — mixed column names, multiple sheets, gaps, and inconsistent labels like “OK”, “KABUL”, or “fail?”. During onboarding it profiles your files and confirms with you how it interpreted each column before any analysis runs.",
  },
  {
    question: "Is my data secure?",
    answer:
      "Your files are transferred over TLS, stored encrypted, and used only to generate your plant’s analysis — never to train models for other customers. You can request deletion of all uploaded data at any time. A full security summary is shared with every pilot agreement.",
  },
  {
    question: "What industries do you support?",
    answer:
      "Chemical, textile, and food & beverage batch manufacturers are the initial focus. If you run any batch process with recorded parameters and accept/reject outcomes — pharma-adjacent, plastics, ceramics — join the waitlist and note your industry; the approach generalizes.",
  },
  {
    question: "When can I get access?",
    answer:
      "Pilot access opens in small groups, in waitlist order. Early pilots work directly with us on their data, at no cost, in exchange for feedback. You’ll get an email when your spot opens — nothing else, no drip campaign.",
  },
  {
    question: "How much historical data do I need?",
    answer:
      "A useful starting point is a few hundred batches with recorded outcomes — for most plants that’s one or two years of records. Less can still surface parameter trends; more makes rejection-risk patterns sharper.",
  },
];

export default function Faq() {
  return (
    <section className="border-b border-line bg-panel">
      <div className="mx-auto max-w-page px-4 py-16 sm:px-6 sm:py-20">
        <SectionHeading index="05" eyebrow="FAQ" title="Fair questions." />
        <div className="max-w-2xl divide-y divide-line border-y border-line">
          {FAQ_ITEMS.map((item) => (
            <details key={item.question} className="faq-item group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-left">
                <span className="font-heading text-base font-semibold text-ink">
                  {item.question}
                </span>
                <span
                  aria-hidden="true"
                  className="faq-marker shrink-0 font-mono text-lg text-signal"
                >
                  +
                </span>
              </summary>
              <p className="pb-5 pr-8 text-sm leading-relaxed text-ink-soft">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
