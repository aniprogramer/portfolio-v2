import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-serif/400-italic.css";
import "./globals.css";
import { portfolioData } from "@/data/portfolio";
import { MotionProvider } from "@/components/ui/MotionProvider";

// VERIFY: production domain is unconfirmed; set NEXT_PUBLIC_SITE_URL in deployment.
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://aniket.de";
const title = `${portfolioData.name} | ${portfolioData.headline}`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description: portfolioData.seoDescription,
  openGraph: { title, description: portfolioData.seoDescription, type: "website", url: "/" },
  twitter: { card: "summary", title, description: portfolioData.seoDescription },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#05060a",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body className="antialiased" suppressHydrationWarning>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
