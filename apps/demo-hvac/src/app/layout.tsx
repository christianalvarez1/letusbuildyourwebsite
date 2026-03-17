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
  title: "ComfortCraft HVAC | Heating and Cooling Experts",
  description:
    "Premium HVAC website demo featuring emergency repairs, system installs, maintenance memberships, and local service area SEO.",
  keywords: [
    "hvac website demo",
    "heating and cooling service",
    "ac repair landing page",
    "furnace installation",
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
