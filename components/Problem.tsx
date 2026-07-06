import SectionHeading from "@/components/SectionHeading";

const PROBLEMS = [
  {
    title: "Your quality data is scattered",
    body: "Batch logs in one workbook, lab results in another, operator notes in a third. Nobody can answer “what changed in the last 200 batches?” without a day of copy-pasting.",
  },
  {
    title: "You find out after the reject",
    body: "The lab flags a batch, the customer sends it back, and only then does the digging start. The warning signs were in the numbers — three batches earlier.",
  },
  {
    title: "The “proper” fix doesn’t fit your plant",
    body: "An ERP rollout takes a year and a consultant. A data scientist is a hire you can’t justify. So the spreadsheets stay, and so do the surprises.",
  },
];

export default function Problem() {
  return (
    <section className="border-b border-line">
      <div className="mx-auto max-w-page px-4 py-16 sm:px-6 sm:py-20">
        <SectionHeading
          index="01"
          eyebrow="The problem"
          title="The answers are in your spreadsheets. Getting them out is the hard part."
        />
        <div className="grid gap-px border border-line bg-line md:grid-cols-3">
          {PROBLEMS.map((problem) => (
            <div key={problem.title} className="bg-panel p-6">
              <h3 className="font-heading text-lg font-semibold text-ink">
                {problem.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                {problem.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
