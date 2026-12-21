import type { Metadata } from "next";
import "@fontsource-variable/manrope";
import "@fontsource/instrument-serif/latin-400.css";
import "@fontsource/instrument-serif/latin-400-italic.css";
import "lenis/dist/lenis.css";
import "./style.css";
import { person } from "./data";
const title = person.name + " — AI & Machine Learning Engineer";
export const metadata: Metadata = {
  title,
  description: person.intro,
  metadataBase: new URL(
    process.env.SITE_URL ||
      (process.env.VERCEL_PROJECT_PRODUCTION_URL
        ? "https://" + process.env.VERCEL_PROJECT_PRODUCTION_URL
        : "http://localhost:3000"),
  ),
  openGraph: {
    title,
    description: person.intro,
    images: [
      { url: person.photos.hero, width: 1600, height: 1200, alt: person.name },
    ],
  },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
