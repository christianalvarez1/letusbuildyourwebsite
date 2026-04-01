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
  title: "Let Us Build Your Website | Stunning Sites for Home Service Businesses",
  description:
    "We design and launch conversion-focused websites for contractors, HVAC companies, roofers, cleaners, and local service teams that need more calls and reliable growth.",
  keywords: [
    "home service website design",
    "contractor website builder",
    "HVAC website",
    "cleaning service website",
    "roofing website",
    "lead generation website",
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
