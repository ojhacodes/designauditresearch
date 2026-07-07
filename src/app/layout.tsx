import type { Metadata, Viewport } from "next";
import { Geist, IBM_Plex_Sans } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const ibmPlexSans = IBM_Plex_Sans({
  variable: "--font-ibm-plex-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "DesignAudit | Benchmarking AI Generated User Interfaces",
  description:
    "Benchmarking AI Generated User Interfaces Using Human-Centered Design Principles.",
  keywords: [
    "DesignAudit",
    "AI generated UI",
    "Human-Centered Design",
    "Usability Benchmarking",
    "Large Language Models",
    "Design Evaluation",
  ],
  authors: [{ name: "DesignAudit Team" }],
  openGraph: {
    title: "DesignAudit — Benchmarking AI Generated User Interfaces",
    description:
      "Benchmarking AI Generated User Interfaces Using Human-Centered Design Principles.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "DesignAudit — Benchmarking AI Generated User Interfaces",
    description:
      "Benchmarking AI Generated User Interfaces Using Human-Centered Design Principles.",
  },
};

export const viewport: Viewport = {
  themeColor: "#121110",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${ibmPlexSans.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body 
        className="min-h-full flex flex-col font-geist bg-bg-warm text-text-charcoal relative selection:bg-stone-850 selection:text-text-charcoal transition-colors duration-200"
        suppressHydrationWarning
      >
        {/* Grain overlay for Anthropic-like texture */}
        <div className="grain-overlay" aria-hidden="true" />
        <div className="relative z-10 flex-grow flex flex-col">{children}</div>
      </body>
    </html>
  );
}
