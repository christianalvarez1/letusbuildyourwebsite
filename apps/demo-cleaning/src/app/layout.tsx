import type { Metadata } from "next";
import { Inter_Tight, Sora } from "next/font/google";
import "./globals.css";

const headingFont = Sora({
  variable: "--font-heading",
  subsets: ["latin"],
});

const bodyFont = Inter_Tight({
  variable: "--font-body",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Sparkle & Co Cleaning | Residential and Commercial Cleaning",
  description:
    "Professional cleaning website demo featuring recurring plans, move-in/move-out services, deep cleaning packages, and quote-first lead flow.",
  keywords: [
    "cleaning company website",
    "house cleaning services",
    "commercial cleaning landing page",
    "maid service quote form",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${headingFont.variable} ${bodyFont.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
