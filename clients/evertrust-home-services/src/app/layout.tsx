import type { Metadata } from "next";
import { Inter_Tight, Sora } from "next/font/google";
import { clientInfo } from "./clientInfo";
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
  title: `${clientInfo.businessName} | ${clientInfo.hero.headline}`,
  description: clientInfo.seo.description,
  keywords: clientInfo.seo.keywords,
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
