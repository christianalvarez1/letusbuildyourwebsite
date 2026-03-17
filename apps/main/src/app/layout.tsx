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
  title: "Let Us Build Your Website | Home Service Websites That Convert",
  description:
    "We design high-converting, mobile-first websites for home service businesses that need more calls, leads, and booked jobs.",
  keywords: [
    "home service website design",
    "contractor web design",
    "hvac website",
    "roofing website",
    "cleaning service website",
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
