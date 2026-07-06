import Footer from "@/components/Footer";
import Nav from "@/components/Nav";

// Shared frame for secondary pages (/about, /contact, /privacy, /terms):
// same nav/footer and type scale as the landing page.
export default function PageShell({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <Nav />
      <main className="border-b border-line">
        <div className="mx-auto max-w-page px-4 py-14 sm:px-6 sm:py-16">
          <p className="mb-3 font-mono text-xs uppercase tracking-widest text-ink-faint">
            {eyebrow}
          </p>
          <h1 className="max-w-2xl font-heading text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            {title}
          </h1>
          <div className="mt-8 max-w-2xl">{children}</div>
        </div>
      </main>
      <Footer />
    </>
  );
}
