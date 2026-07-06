import Wordmark from "@/components/Wordmark";

export default function Nav() {
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-paper/95 backdrop-blur-sm">
      <nav className="relative mx-auto flex h-16 max-w-page items-center justify-between px-4 sm:px-6">
        <a href="/" className="flex items-baseline gap-1.5">
          <Wordmark className="text-lg" />
          <span className="hidden font-mono text-[11px] text-ink-faint sm:inline ">
            batch quality analysis
          </span>
        </a>
        <div className="absolute left-1/2 flex -translate-x-1/2 items-center gap-5 sm:gap-6">
          <a
            href="/about"
            className="text-sm text-ink-faint transition-colors hover:text-ink"
          >
            About
          </a>
          <a
            href="/contact"
            className="text-sm text-ink-faint transition-colors hover:text-ink"
          >
            Contact
          </a>
        </div>
        <a
          href="/#waitlist"
          className="flex h-10 items-center bg-signal px-4 text-sm font-semibold text-white transition-colors hover:bg-signal-deep"
        >
          Join the waitlist
        </a>
      </nav>
    </header>
  );
}
