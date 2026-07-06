import BeforeAfterVisual from "@/components/BeforeAfterVisual";
import WaitlistForm from "@/components/WaitlistForm";

export default function Hero() {
  return (
    <section id="top" className="border-b border-line">
      <div className="mx-auto max-w-page px-4 py-14 sm:px-6 sm:py-20">
        <div className="max-w-2xl">
          <p className="mb-4 font-mono text-xs uppercase tracking-widest text-signal">
            For batch manufacturers running quality in Excel
          </p>
          <h1 className="font-heading text-4xl font-bold leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-6xl">
            Know which batches will fail before you ship them.
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-soft">
            BatchIQ reads the batch and quality Excel files you already keep
            and returns a plain-language report: which parameters are driving
            rejections, and which open batches look like past failures.
          </p>
          <div className="mt-8 max-w-xl">
            <WaitlistForm variant="hero" id="waitlist" />
            <p className="mt-3 font-mono text-xs text-ink-faint">
              No ERP integration. No setup project. First pilots open soon.
            </p>
          </div>
        </div>

        <div className="mt-14">
          <BeforeAfterVisual />
        </div>
      </div>
    </section>
  );
}
