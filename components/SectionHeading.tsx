export default function SectionHeading({
  index,
  eyebrow,
  title,
}: {
  index: string;
  eyebrow: string;
  title: string;
}) {
  return (
    <div className="mb-10">
      <p className="mb-3 font-mono text-xs uppercase tracking-widest text-ink-faint">
        <span className="text-signal">{index}</span> / {eyebrow}
      </p>
      <h2 className="max-w-2xl font-heading text-3xl font-bold tracking-tight text-ink sm:text-4xl">
        {title}
      </h2>
    </div>
  );
}
