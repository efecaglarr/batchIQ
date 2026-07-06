import SectionHeading from "@/components/SectionHeading";

const STEPS = [
  {
    number: "1",
    title: "Upload your existing Excel",
    body: "The batch and quality workbooks you keep today, as they are. No reformatting, no template to fill in, no columns to rename.",
  },
  {
    number: "2",
    title: "BatchIQ profiles your data",
    body: "It maps your parameters — pH, viscosity, temperature, whatever you measure — and flags the patterns tied to your past accept/reject outcomes.",
  },
  {
    number: "3",
    title: "Read the report, act on it",
    body: "A plain-language report: what’s driving rejection risk, which open batches to watch, and trends over time. Exportable, shareable with the floor.",
  },
];

export default function HowItWorks() {
  return (
    <section className="border-b border-line bg-panel">
      <div className="mx-auto max-w-page px-4 py-16 sm:px-6 sm:py-20">
        <SectionHeading
          index="02"
          eyebrow="How it works"
          title="From workbook to risk report in three steps."
        />
        <ol className="grid gap-8 md:grid-cols-3 md:gap-6">
          {STEPS.map((step) => (
            <li key={step.number} className="relative border-t-2 border-signal pt-5">
              <span className="font-mono text-xs uppercase tracking-widest text-ink-faint">
                Step {step.number}
              </span>
              <h3 className="mt-2 font-heading text-xl font-semibold text-ink">
                {step.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                {step.body}
              </p>
            </li>
          ))}
        </ol>
        <p className="mt-10 border border-line bg-paper px-4 py-3 font-mono text-xs text-ink-soft">
          Typical time from first upload to first report: days — not the months
          an ERP or MES project takes.
        </p>
      </div>
    </section>
  );
}
