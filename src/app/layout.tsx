import type { Metadata } from "next";
import { DM_Sans, Inter, Caveat, Playfair_Display } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
});

const caveat = Caveat({
  variable: "--font-handwriting",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const playfair = Playfair_Display({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Ritwika | AI Developer & Full Stack Engineer",
  description:
    "Portfolio of Ritwika — Final Year B.Tech student specializing in AI, Machine Learning, and Full Stack Development. Building intelligent products that solve real-world problems.",
  keywords: [
    "Ritwika",
    "Portfolio",
    "AI Developer",
    "Full Stack Developer",
    "Machine Learning",
    "Software Engineer",
    "React",
    "Next.js",
    "Python",
  ],
  authors: [{ name: "Ritwika" }],
  openGraph: {
    title: "Ritwika | AI Developer & Full Stack Engineer",
    description:
      "Explore Ritwika's creative digital world — AI products, full-stack projects, and a passion for building meaningful technology.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${inter.variable} ${caveat.variable} ${playfair.variable} antialiased`}
    >
      <body className="min-h-screen bg-cream text-ink font-[family-name:var(--font-body)] overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
