import type { Metadata } from "next";
import { inter, playfair } from "@/lib/fonts";
import { NavBar } from "@/components/layout/NavBar";
import { Footer } from "@/components/layout/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: "Devin MacBain - Marketing Strategist & Creative Professional",
  description: "Marketing professional with expertise in B2B research, content strategy, and creative problem-solving. Based in Vermont with experience in tech, clean energy, and entrepreneurship.",
  openGraph: {
    title: "Devin MacBain - Marketing Strategist",
    description: "Marketing professional with expertise in B2B research, content strategy, and creative problem-solving.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="antialiased">
        <NavBar />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
