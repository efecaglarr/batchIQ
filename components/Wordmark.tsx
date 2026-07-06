// Wordmark: "Batch" in ink, "IQ" in the signal color — the two-part split is
// the brand mark, so keep it consistent anywhere the name is set as a logo.
export default function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`font-heading font-bold tracking-tight ${className}`}>
      <span className="text-ink">Batch</span>
      <span className="text-signal">IQ</span>
    </span>
  );
}
