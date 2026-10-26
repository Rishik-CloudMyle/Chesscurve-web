import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import SmoothScroll from "@/lib/SmoothScroll";
import MascotBot from "@/components/MascotBot";
import LeadModalProvider from "@/components/LeadModalProvider";
import "./globals.css";

// Self-hosted to exactly match the Figma type (fonts.googleapis.com is
// unreachable from the build env). Geist + DM Serif Display + Shantell Sans.
const geist = localFont({
  variable: "--font-geist",
  display: "swap",
  src: [
    { path: "./fonts/Geist-Variable.woff2", weight: "100 900", style: "normal" },
    { path: "./fonts/Geist-Italic-Variable.woff2", weight: "100 900", style: "italic" },
  ],
});

const dmSerif = localFont({
  variable: "--font-dm-serif",
  display: "swap",
  src: [
    { path: "./fonts/DMSerifDisplay-Regular.woff2", weight: "400", style: "normal" },
    { path: "./fonts/DMSerifDisplay-Italic.woff2", weight: "400", style: "italic" },
  ],
});

const shantell = localFont({
  variable: "--font-shantell",
  display: "swap",
  src: [
    { path: "./fonts/ShantellSans-500.woff2", weight: "500", style: "normal" },
    { path: "./fonts/ShantellSans-500i.woff2", weight: "500", style: "italic" },
    { path: "./fonts/ShantellSans-600.woff2", weight: "600", style: "normal" },
    { path: "./fonts/ShantellSans-600i.woff2", weight: "600", style: "italic" },
  ],
});

export const metadata: Metadata = {
  // One official address. The site answers on both chesscurve.com and
  // www.chesscurve.com, which search engines treat as two separate sites (two
  // results, two favicons). Every page declares its canonical URL on the apex
  // domain; pages override the "/" below with their own path.
  metadataBase: new URL("https://chesscurve.com"),
  alternates: { canonical: "/" },
  title: "ChessCurve — From your first move to Graduation",
  description:
    "World's first structured, semester-based chess program. Learn step by step with expert FIDE coaches, smart technology, and measurable progress.",
};

// Real responsive layout — the page reflows for phones/tablets via Tailwind
// breakpoints. (Previously the viewport was pinned to 1512px to mirror the
// desktop composition; that hard-coded scaling is gone.)
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${geist.variable} ${dmSerif.variable} ${shantell.variable} antialiased`}
    >
      <body>
        {/* one shared lead-capture modal for every reserve/book CTA on the page */}
        <LeadModalProvider>
          {/* .page-zoom renders the site at 90% on desktop — see globals.css */}
          <div className="page-zoom">
            <SmoothScroll>{children}</SmoothScroll>
            <MascotBot />
          </div>
        </LeadModalProvider>
      </body>
    </html>
  );
}
