import type { Metadata } from "next";
import localFont from "next/font/local";
import { Inter } from "next/font/google";
import "./globals.css";
import Providers from "@/providers";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

// Note: Mountains of Christmas font is not available in next/font/google
// We'll load it via CSS @import in globals.css

export const metadata: Metadata = {
  title: "Xmas Magic Transformer",
  description: "Turn your memories into festive masterpieces with AI magic",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${inter.variable} antialiased snow-bg min-h-screen`}
        style={{ fontFamily: 'var(--font-inter), sans-serif' }}
      >
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
