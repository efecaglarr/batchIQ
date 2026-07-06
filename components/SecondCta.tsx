import WaitlistForm from "@/components/WaitlistForm";

export default function SecondCta() {
  return (
    <section className="border-b border-line">
      <div className="mx-auto max-w-page px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-xl text-center">
          <h2 className="font-heading text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Get early access
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-soft">
            Pilot spots are limited and filled in order. Leave your email and
            we&rsquo;ll reach out when yours opens.
          </p>
          <div className="mt-6">
            <WaitlistForm variant="compact" />
          </div>
        </div>
      </div>
    </section>
  );
}
