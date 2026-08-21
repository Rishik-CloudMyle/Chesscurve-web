import type { Metadata } from "next";
import { Inter, Shantell_Sans } from "next/font/google";
import SmoothScroll from "@/lib/SmoothScroll";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const shantellSans = Shantell_Sans({
  variable: "--font-shantell",
  subsets: ["latin"],
  weight: ["500", "600"],
});

export const metadata: Metadata = {
  title: "ChessCurve — From your first move to Graduation",
  description:
    "World's first structured, semester-based chess program. Learn step by step with expert FIDE coaches, smart technology, and measurable progress.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${shantellSans.variable} antialiased`}>
      <body>
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
