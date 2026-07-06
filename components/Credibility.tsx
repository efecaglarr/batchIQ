import SectionHeading from "@/components/SectionHeading";

export default function Credibility() {
  return (
    <section className="border-b border-line bg-panel">
      <div className="mx-auto max-w-page px-4 py-16 sm:px-6 sm:py-20">
        <SectionHeading
          index="04"
          eyebrow="Why trust it"
          title="Built on real production data."
        />
        <div className="max-w-2xl">
          <p className="text-base leading-relaxed text-ink-soft">
            The analysis approach behind BatchIQ was developed and validated
            on real batch classification work — actual production records with
            sensor parameters and accept/reject outcomes, not synthetic demo
            data. We&rsquo;re now opening it to a small group of pilot plants
            before wider release.
          </p>
          {/* {{CASE_STUDY_PLACEHOLDER}} — drop the first real pilot case study
              here: plant profile (industry, batch volume), what the model
              flagged, and the measured outcome. Do not ship logos or
              testimonials that don't exist. */}
          <p className="mt-6 border-l-2 border-signal pl-4 font-mono text-xs leading-relaxed text-ink-faint">
            Pilot case studies will be published here as they complete — with
            real numbers, named or anonymized at the plant&rsquo;s choice.
          </p>
        </div>
      </div>
    </section>
  );
}
