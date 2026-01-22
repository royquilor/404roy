import { Canvas } from "@/components/Canvas";
import type { Metadata } from "next";

/**
 * Home page metadata for 404roy
 * 
 * Defines the title and description for 404roy canvas.
 * A draggable field of curated taste.
 */
export const metadata: Metadata = {
  title: "404roy",
  description: "A draggable field of curated taste. Free-form canvas with spatial groups for UI Design, Brand/Posters, Interior Design, and Fonts/Type. Discover meaning through movement.",
  keywords: ["404roy", "canvas", "portfolio", "curated", "spatial", "draggable", "interactive", "design", "taste"],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "404roy — A draggable field of curated taste",
    description: "A draggable field of curated taste. Free-form canvas with spatial groups for UI Design, Brand/Posters, Interior Design, and Fonts/Type.",
    type: "website",
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: "404roy — A draggable field of curated taste",
    description: "A draggable field of curated taste. Free-form canvas with spatial groups.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

/**
 * HomePage - Home page component
 * 
 * Displays the 404roy structured chaos canvas.
 * 
 * @returns Home page with 404roy canvas
 */
export default function HomePage() {
  return <Canvas />;
}
