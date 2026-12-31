import type { Metadata } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { Navigation } from "@/components/layout/Navigation";
import { Footer } from "@/components/layout/Footer";
import { siteConfig } from "@/content/site";
import { siteUrl } from "@/lib/discovery";
import "@/styles/globals.css";
import "@/styles/space.css";
import "@/styles/navigation.css";

const display = localFont({
  src: "../node_modules/@fontsource-variable/space-grotesk/files/space-grotesk-latin-wght-normal.woff2",
  variable: "--font-space-grotesk",
  weight: "300 700",
});

const body = localFont({
  src: "../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
  variable: "--font-inter",
  weight: "100 900",
});

const mono = localFont({
  src: "../node_modules/@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2",
  variable: "--font-jetbrains-mono",
  weight: "100 800",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: siteConfig.siteName,
  description: `${siteConfig.displayName} — ${siteConfig.tagline}`,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} ${mono.variable}`}
    >
      <body className="isolate">
        <div className="space-sky" aria-hidden="true">
          <span className="stars stars-distant" />
          <span className="stars stars-middle" />
          <span className="stars stars-near" />
        </div>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Navigation />
        <main id="main" tabIndex={-1} className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
