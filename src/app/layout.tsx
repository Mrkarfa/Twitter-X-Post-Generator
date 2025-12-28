import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { LenisProvider } from "@/components/LenisProvider";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Twitter Post Generator | AI-Powered News to Tweet",
  description:
    "Transform any news topic into engaging Twitter/X posts with AI-generated images using Gemini Pro",
  keywords: [
    "twitter",
    "x",
    "ai",
    "news",
    "social media",
    "content generation",
    "gemini",
  ],
  authors: [{ name: "Twitter Post Generator" }],
  openGraph: {
    title: "Twitter Post Generator | AI-Powered News to Tweet",
    description:
      "Transform any news topic into engaging Twitter/X posts with AI-generated images",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} font-sans antialiased`}>
        <LenisProvider>{children}</LenisProvider>
      </body>
    </html>
  );
}
