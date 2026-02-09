import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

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
      <body className={`${inter.variable} antialiased font-sans`}>
        {children}
      </body>
    </html>
  );
}
