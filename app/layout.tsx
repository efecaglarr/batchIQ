import type { Metadata } from "next";
import { Archivo, IBM_Plex_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

// Typographic pairing: Archivo (sturdy grotesque) for headings,
// IBM Plex Sans for body, IBM Plex Mono for data labels and figures.
const archivo = Archivo({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-archivo",
});

const plexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-plex-sans",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
});

export const metadata: Metadata = {
  title: {
    default: "BatchIQ — Know which batches will fail before you ship them",
    template: "%s — BatchIQ",
  },
  description:
    "BatchIQ reads the batch and quality Excel files you already keep and turns them into plain-language risk analysis. No ERP, no IT project, no data scientist.",
  openGraph: {
    title: "BatchIQ — Know which batches will fail before you ship them",
    description:
      "BatchIQ reads the batch and quality Excel files you already keep and turns them into plain-language risk analysis. No ERP, no IT project, no data scientist.",
    siteName: "BatchIQ",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${archivo.variable} ${plexSans.variable} ${plexMono.variable}`}
    >
      <body>
        {/* Marks JS as available before first paint so scroll-reveal CSS
            only hides content when the observer will actually run. */}
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js')",
          }}
        />
        {children}
      </body>
    </html>
  );
}
