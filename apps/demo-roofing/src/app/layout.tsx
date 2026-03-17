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
  title: "Summit Peak Roofing | Roof Repair and Replacement",
  description:
    "Roofing website demo with storm response messaging, insurance claim guidance, trust badges, and conversion-first quote flow.",
  keywords: [
    "roofing website demo",
    "roof replacement landing page",
    "storm damage roof repair",
    "roofing contractor web design",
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
