import Wordmark from "@/components/Wordmark";

const FOOTER_LINKS = [
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
];

export default function Footer() {
  return (
    <footer className="bg-paper">
      <div className="mx-auto max-w-page px-4 py-8 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <Wordmark className="text-base" />
          <nav className="flex flex-wrap gap-x-6 gap-y-2 font-mono text-xs text-ink-soft">
            {FOOTER_LINKS.map((link) => (
              <a key={link.href} href={link.href} className="hover:text-ink">
                {link.label}
              </a>
            ))}
          </nav>
        </div>
        <div className="mt-6 flex flex-col items-start justify-between gap-2 border-t border-line pt-6 font-mono text-xs text-ink-faint sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} BatchIQ. All rights reserved.</p>
          <a href="mailto:hello@batchiq.example" className="hover:text-ink">
            hello@batchiq.example
          </a>
        </div>
      </div>
    </footer>
  );
}
