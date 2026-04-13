import type { Metadata, Viewport } from "next";
import { Poppins, Inter, Noto_Sans_Devanagari } from "next/font/google";
import "./globals.css";
import Providers from "./components/Providers";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const notoDevanagari = Noto_Sans_Devanagari({
  variable: "--font-noto-devanagari",
  subsets: ["devanagari"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const siteUrl = "https://sehatras.com"; // ← update before deploy

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Sehat Ras – Sehat ka Ras | Natural Health Juices",
    template: "%s | Sehat Ras",
  },
  description:
    "Sehat Ras — 100% natural health juices for fat loss, detox, skin glow & daily hydration. Alkaline Water, Thermo Detox Fat Loss Ras, and Beauty Care Juice. Doctor inspired formula.",
  keywords: [
    "sehat ras",
    "natural health juice",
    "fat loss juice india",
    "alkaline water",
    "beauty juice",
    "detox drink",
    "weight loss juice",
    "thermo detox",
    "health drink india",
    "sehat ka ras",
  ],
  authors: [{ name: "Sehat Ras" }],
  creator: "Sehat Ras",
  publisher: "Sehat Ras",
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: "Sehat Ras",
    title: "Sehat Ras – Natural Health Juices for Everyday Wellness",
    description:
      "100% natural functional juices for fat loss, detox, skin glow & hydration. Doctor inspired formula. No chemicals, no shortcuts.",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Sehat Ras – Sehat ka Ras",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sehat Ras – Natural Health Juices for Everyday Wellness",
    description:
      "100% natural functional juices for fat loss, detox, skin glow & hydration. Doctor inspired formula.",
    images: ["/opengraph-image"],
    creator: "@sehatras",
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  manifest: "/manifest.json",
};

export const viewport: Viewport = {
  themeColor: "#6BBF59",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="hi"
      className={`${poppins.variable} ${inter.variable} ${notoDevanagari.variable}`}
    >
      <body className="min-h-screen overflow-x-hidden">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
