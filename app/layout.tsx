import "./globals.css";
import type { Metadata } from "next";
import CookieBanner from "@/components/CookieBanner";

export const metadata: Metadata = {
  title: "AppMarket.mz — Premium Digital Software Packs",
  description:
    "Marketplace for ready-to-launch digital software including Aviator predictors, Forex robots, and fintech lending apps. Built for entrepreneurs and digital operators.",

  openGraph: {
    title: "AppMarket.mz — Premium Digital Software Packs",
    description:
      "Premium digital software packs ready for launch. Aviator predictors, Forex robots, and fintech apps.",
    url: "https://appmarket.mz",
    siteName: "AppMarket",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "AppMarket digital software marketplace",
      },
    ],
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "AppMarket.mz",
    description:
      "Premium digital software packs ready for launch.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-white text-neutral-900 antialiased">

        {children}

        {/* Cookie banner */}
        <CookieBanner />

      </body>
    </html>
  );
}