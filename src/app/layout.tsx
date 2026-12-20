import type { Metadata, Viewport } from "next";
import "@fontsource-variable/bricolage-grotesque/standard.css";
import "@fontsource-variable/inter";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
import { SITE_DESCRIPTION, SITE_NAME } from "@/lib/constants";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://clipbloxagency.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Turn Content Into Growth | ClipBlox",
    template: "%s | ClipBlox",
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "clipping agency",
    "clip marketing",
    "UGC clipping",
    "content repurposing",
    "creator growth",
    "short form clips",
    "ClipBlox",
    "ClipBlox Agency",
    "ClipBlox Nation",
  ],
  applicationName: "ClipBlox",
  authors: [{ name: "ClipBlox" }],
  creator: "ClipBlox",
  publisher: "ClipBlox",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: SITE_NAME,
    title: "Turn Content Into Growth | ClipBlox",
    description: SITE_DESCRIPTION,
    images: [
      {
        url: "/brand/og.png",
        width: 1200,
        height: 630,
        alt: "ClipBlox - Clipping Agency | Content Repurposing | Creator Growth",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Turn Content Into Growth | ClipBlox",
    description: SITE_DESCRIPTION,
    images: ["/brand/og.png"],
    creator: "@clipbloxnation",
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/brand/icon-16.png", sizes: "16x16", type: "image/png" },
      { url: "/brand/icon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/brand/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/brand/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/brand/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
    other: [{ rel: "mask-icon", url: "/brand/maskable-192.png", color: "#D71920" }],
  },
  manifest: "/site.webmanifest",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: "#0A0A0A",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={GeistMono.variable}>
      <body className="min-h-screen bg-[#0A0A0A] font-sans text-white antialiased">{children}</body>
    </html>
  );
}
