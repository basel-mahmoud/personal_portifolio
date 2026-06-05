import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ScrollToTopOnReload } from "@/components/layout/ScrollToTopOnReload";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { SmoothScrollProvider } from "@/components/layout/SmoothScrollProvider";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Basel | Full Stack Product Engineer",
    template: "%s · Basel",
  },
  description:
    "Product-focused engineer building end-to-end web, AI, and mobile systems.",
  openGraph: {
    title: "Basel | Full Stack Product Engineer",
    description:
      "Product-focused engineer building end-to-end web, AI, and mobile systems.",
    url: siteUrl,
    siteName: "Basel",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Basel | Full Stack Product Engineer",
    description:
      "Product-focused engineer building end-to-end web, AI, and mobile systems.",
  },
  icons: {
    icon: "/logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${inter.variable}`}>
      <body className="editorial-shell font-sans">
        <Script id="scroll-restoration-manual" strategy="beforeInteractive">
          {`try{history.scrollRestoration='manual'}catch(e){}`}
        </Script>
        <SmoothScrollProvider>
          <ScrollToTopOnReload />
          <ScrollProgress />
          <Navbar />
          <main>{children}</main>
          <Footer />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
