import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const inter = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const UMAMI_WEBSITE_ID = "9966596e-1786-411e-b168-a345398264ae";
const UMAMI_SCRIPT_URL =
  process.env.NEXT_PUBLIC_UMAMI_SCRIPT_URL ?? "https://umami.yesidlopez.de/umami";

export const metadata: Metadata = {
  title: "Artikel: Der, Die, Das - Master German Articles",
  description:
    "The best app to practice German articles der, die, das. Learn with 1000+ words organized by categories, pronunciation audio, and dark mode. Download free on iOS.",
  keywords: [
    "German articles",
    "der die das",
    "learn German",
    "German grammar",
    "German vocabulary",
    "language learning",
    "iOS app",
  ],
  openGraph: {
    title: "Artikel: Der, Die, Das - Master German Articles",
    description:
      "The best app to practice German articles. Learn with 1000+ words, pronunciation audio, and more.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      {process.env.NODE_ENV === "production" ? (
        <Script
          id="umami-analytics"
          src={UMAMI_SCRIPT_URL}
          data-website-id={UMAMI_WEBSITE_ID}
          strategy="afterInteractive"
        />
      ) : null}
      <body className={`${inter.variable} antialiased font-sans`}>
        {children}
      </body>
    </html>
  );
}
