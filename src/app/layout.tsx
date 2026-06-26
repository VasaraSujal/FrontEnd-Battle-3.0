import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://armory-ai.vercel.app"),
  title: "Armory | Next-Gen AI Automation Platform",
  description: "Advanced AI-driven data automation platform. Build, scale, and secure your automated workflows with Armory.",
  openGraph: {
    title: "Armory | Next-Gen AI Automation Platform",
    description: "Advanced AI-driven data automation platform.",
    type: "website",
    url: "https://armory-ai.vercel.app",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Armory AI Platform Preview",
      }
    ],
  },
};

import ScrollRevealProvider from "@/components/ScrollRevealProvider";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <ScrollRevealProvider />
        {children}
      </body>
    </html>
  );
}
