import type { Metadata } from "next";
import Script from "next/script";
import localFont from "next/font/local";
import SmoothScroll from "@/lib/SmoothScroll";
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
  title: "ChessCurve — From your first move to Graduation",
  description:
    "World's first structured, semester-based chess program. Learn step by step with expert FIDE coaches, smart technology, and measurable progress.",
};

// The site is a single desktop layout (1512px Figma artboard). Rather than
// reflow for small screens, we pin the layout viewport to 1512 and let the
// browser scale the whole page down to fit — so phones/tablets show the exact
// desktop composition, just smaller. `width=1512` alone isn't enough (iOS
// renders it 1:1 and lets you pan the top-left corner), so we compute an
// explicit initial-scale from the real screen width before hydration.
// Screens >= 1512 keep the normal responsive meta. Pinch-zoom stays enabled.
const VIEWPORT_FIT = `(function(){try{
  var D=1512;
  function apply(){
    var m=document.querySelector('meta[name="viewport"]');
    if(!m){m=document.createElement('meta');m.setAttribute('name','viewport');document.head.appendChild(m);}
    var w=(window.screen&&window.screen.width)||window.innerWidth||D;
    if(w<D){
      var s=Math.round((w/D)*100000)/100000;
      m.setAttribute('content','width='+D+',initial-scale='+s+',minimum-scale='+s);
    }else{
      m.setAttribute('content','width=device-width,initial-scale=1');
    }
  }
  apply();
  window.addEventListener('orientationchange',function(){setTimeout(apply,200);});
}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${geist.variable} ${dmSerif.variable} ${shantell.variable} antialiased`}
    >
      <body>
        <Script id="viewport-fit" strategy="beforeInteractive">
          {VIEWPORT_FIT}
        </Script>
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
