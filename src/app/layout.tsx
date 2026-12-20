import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { SITE_DESCRIPTION, SITE_NAME } from "@/lib/constants";
import { getSiteUrl } from "@/lib/utils";
import "./globals.css";

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${SITE_NAME} — Turn Content Into Growth`,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: [
    "ClipBlox",
    "creator marketing",
    "short-form content",
    "content distribution",
    "gaming marketing",
    "Roblox marketing",
    "TikTok marketing",
    "YouTube Shorts",
    "Instagram Reels",
    "clipper network",
  ],
  icons: {
    icon: [
      { url: "/brand/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/brand/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: "/brand/apple-touch-icon.png",
  },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: `${SITE_NAME} — Turn Content Into Growth`,
    description: SITE_DESCRIPTION,
    url: siteUrl,
    images: [{ url: "/brand/og.png", width: 1200, height: 630, alt: `${SITE_NAME} — Creator-Led Marketing` }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} — Turn Content Into Growth`,
    description: SITE_DESCRIPTION,
    images: ["/brand/og.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={GeistSans.variable}>
      <body className="min-h-screen bg-background text-white antialiased">{children}</body>
    </html>
  );
}
