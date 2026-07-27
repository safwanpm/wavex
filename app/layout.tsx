import type { Metadata } from "next";
import { Inter, Fraunces } from "next/font/google";
import "./globals.css";
import SmoothScrollProvider from "@/components/SmoothScrollProvider";
import GrainOverlay from "@/components/GrainOverlay";
import CustomCursor from "@/components/CustomCursor";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["SOFT", "WONK", "opsz"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "WaveX — Editorial Web Design & Development Studio",
  description: "WaveX is an independent freelance practice building high-performance, cinematic, and responsive digital products. Websites built to move.",
  keywords: ["Freelance Web Design", "Web Development", "Next.js Developer", "Editorial Web Design", "Cinematic Portfolio"],
  authors: [{ name: "WaveX Studio" }],
  openGraph: {
    title: "WaveX — Editorial Web Design & Development Studio",
    description: "WaveX is an independent freelance practice building high-performance, cinematic, and responsive digital products.",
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
      className={`${inter.variable} ${fraunces.variable} h-full antialiased`}
      style={{ scrollBehavior: 'auto' }}
    >
      <body className="min-h-full flex flex-col bg-bg text-fg font-sans select-none selection:bg-accent selection:text-bg">
        <SmoothScrollProvider>
          <GrainOverlay />
          <CustomCursor />
          {children}
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
