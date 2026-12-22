import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Analytics } from '@vercel/analytics/react';

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: 'Mack Sports | Breaking NRL, Combat, NFL & Australian Sport',
  description: 'Fast, unfiltered sports news, fight analysis, and match breakdowns.',
};



export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      // ... inside your RootLayout return:
      <body>
        {children}
        <Analytics />
      </body>

      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
