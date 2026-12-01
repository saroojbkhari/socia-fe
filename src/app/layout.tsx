import type { Metadata, Viewport } from "next";
import { Geist_Mono, Inter, Inter_Tight, Space_Grotesk } from "next/font/google";
import { siteConfig } from "@/config/site";
import InlineScript from "@/components/InlineScript";
import JsonLd from "@/components/JsonLd";
import HtmlAttributesSync from "@/containers/HtmlAttributesSync";
import SessionProvider from "@/containers/SessionProvider";
import StoreProvider from "@/containers/StoreProvider";
import { SESSION_ATTRIBUTE_SCRIPT } from "@/constants/storage";
import { THEME_SCRIPT } from "@/constants/theme";
import { organizationSchema } from "@/utils/structuredData";
import "./globals.css";

/**
 * Space Grotesk for the wordmark, Inter Tight for headings, Inter for UI and body text,
 * Geist Mono for platform codes and small labels.
 */
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], weight: ["600"], variable: "--font-space-grotesk", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const interTight = Inter_Tight({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--font-inter-tight", display: "swap" });
const geistMono = Geist_Mono({ subsets: ["latin"], weight: ["500", "600"], variable: "--font-geist-mono", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: siteConfig.title, template: `%s | ${siteConfig.name}` },
  description: siteConfig.description,
  keywords: [...siteConfig.keywords],
  applicationName: siteConfig.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: siteConfig.name,
    title: siteConfig.title,
    description: siteConfig.description,
    locale: siteConfig.locale,
  },
  twitter: { card: "summary_large_image", title: siteConfig.title, description: siteConfig.description },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
};

export const viewport: Viewport = { themeColor: siteConfig.themeColor };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // suppressHydrationWarning: the inline scripts below set data-theme and data-session on <html> before React loads.
    <html lang="en" className={`${spaceGrotesk.variable} ${inter.variable} ${interTight.variable} ${geistMono.variable}`} suppressHydrationWarning>
      <head>
        <InlineScript html={THEME_SCRIPT} />
        <InlineScript html={SESSION_ATTRIBUTE_SCRIPT} />
      </head>
      <body>
        <HtmlAttributesSync />
        <JsonLd data={organizationSchema} />
        <StoreProvider>
          <SessionProvider>{children}</SessionProvider>
        </StoreProvider>
      </body>
    </html>
  );
}
