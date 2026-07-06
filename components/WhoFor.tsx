import SectionHeading from "@/components/SectionHeading";

const INDUSTRIES = [
  {
    name: "Chemical",
    detail: "Coatings, adhesives, specialty formulations — batch parameters vs. spec limits.",
  },
  {
    name: "Textile",
    detail: "Dye lots and finishing runs — recipe, machine, and shade-pass outcomes.",
  },
  {
    name: "Food & beverage",
    detail: "Production lots with lab results — moisture, micro counts, release decisions.",
  },
];

export default function WhoFor() {
  return (
    <section className="border-b border-line">
      <div className="mx-auto max-w-page px-4 py-16 sm:px-6 sm:py-20">
        <SectionHeading
          index="03"
          eyebrow="Who it’s for"
          title="Built for batch producers, not for enterprise IT departments."
        />

        <div className="grid gap-px border border-line bg-line sm:grid-cols-3">
          {INDUSTRIES.map((industry) => (
            <div key={industry.name} className="bg-panel p-6">
              <h3 className="font-heading text-lg font-semibold text-ink">
                {industry.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                {industry.detail}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-2 lg:items-center">
          <p className="font-heading text-2xl font-bold text-ink sm:text-3xl">
            No ERP. No IT team. No new hires.
          </p>
          <p className="text-sm leading-relaxed text-ink-soft">
            This isn&rsquo;t a generic BI dashboard with your logo on it. It&rsquo;s
            built specifically around batch data and accept/reject outcomes —
            the structure of the quality records batch plants actually keep. If
            your plant runs batches and records results, it fits.
          </p>
        </div>
      </div>
    </section>
  );
}
