import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import SmoothScroll from "@/lib/SmoothScroll";
import MascotBot from "@/components/MascotBot";
import PageMotion from "@/components/motion/PageMotion";
import SentToast from "@/components/SentToast";
import ScrollFx from "@/components/motion/ScrollFx";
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

/** Google Tag Manager container (client: ChessCurve) */
const GTM_ID = "GTM-N7LHX9M8";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${geist.variable} ${dmSerif.variable} ${shantell.variable} antialiased`}
    >
      <head>
        {/* Google Tag Manager — the client's container; GA, Meta Pixel and
           conversion tags are configured inside GTM, not in this code. Lives
           in the root layout so it is on every page exactly once. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`,
          }}
        />
      </head>
      <body>
        {/* Google Tag Manager (noscript) — right after <body> */}
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        {/* one shared lead-capture modal for every reserve/book CTA on the page */}
        <LeadModalProvider>
          {/* .page-zoom renders the site at 90% on desktop — see globals.css */}
          <div className="page-zoom">
            <SmoothScroll>{children}</SmoothScroll>
            <MascotBot />
            <PageMotion />
            <SentToast />
            <ScrollFx />
          </div>
        </LeadModalProvider>
      </body>
    </html>
  );
}
