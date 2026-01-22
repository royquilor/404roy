import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";

/**
 * Space Grotesk font configuration
 * 
 * Using Space Grotesk as the primary font for the entire application.
 * This provides a modern, geometric typeface for body text, headings, and UI elements.
 */
const spaceGrotesk = Space_Grotesk({ 
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

/**
 * Root layout metadata
 * 
 * Defines the default title and description for all pages.
 * Individual pages can override this with their own metadata.
 */
export const metadata: Metadata = {
  title: {
    default: "404roy",
    template: "%s | 404roy",
  },
  description: "404roy — A draggable field of curated taste. Free-form canvas with spatial groups for UI Design, Brand/Posters, Interior Design, and Fonts/Type. Discover meaning through movement.",
  keywords: ["404roy", "canvas", "portfolio", "curated", "spatial", "draggable", "interactive", "design", "taste"],
  authors: [{ name: "Gallery" }],
  creator: "Gallery",
  publisher: "Gallery",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_BASE_URL 
    || (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000")
  ),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    title: "404roy — A draggable field of curated taste",
    description: "404roy — A draggable field of curated taste. Free-form canvas with spatial groups.",
    siteName: "404roy",
  },
  twitter: {
    card: "summary_large_image",
    title: "404roy — A draggable field of curated taste",
    description: "404roy — A draggable field of curated taste. Free-form canvas with spatial groups.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

/**
 * RootLayout - Root layout component for the entire application
 * 
 * Wraps all pages with:
 * - ThemeProvider for dark mode support
 * - Space Grotesk font for all text (body, headings, UI)
 * - Global styles
 * 
 * @param children - React children (page content)
 * @returns Root layout with theme provider
 */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html 
      lang="en" 
      suppressHydrationWarning
      className={spaceGrotesk.variable}
    >
      <body className={spaceGrotesk.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
