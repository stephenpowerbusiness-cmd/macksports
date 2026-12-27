import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Link from 'next/link';
import { Analytics } from "@vercel/analytics/next";
import Script from "next/script";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});
export const metadata: Metadata = {
  metadataBase: new URL('https://macksports.com.au'),
  alternates: {
    canonical: './',
  },
  title: 'Mack Sports | Breaking NRL, Combat, NFL & Australian Sports',
  description: 'Fast, unfiltered sports news, fight analysis, and market audits.',
  other: {
    'google-adsense-account': 'ca-pub-2447554630470403',
  },
};


export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
         <head>
        <script
          async
          src="https://googlesyndication.com"
          crossOrigin="anonymous"
        />
      </head>

      <body className="min-h-full flex flex-col">
        {children}

        <footer className="bg-slate-950 text-slate-400 border-t-4 border-emerald-600 mt-16 text-xs">
          <div className="max-w-6xl mx-auto px-4 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <span className="font-black text-white tracking-wider">MACK SPORTS</span>
              <span className="ml-2">© 2026 Velocity Matrix • Brisbane, QLD, Australia</span>
            </div>
            <nav className="flex flex-wrap items-center gap-5 font-bold">
              <Link href="/" className="hover:text-emerald-400">Home</Link>
              <Link href="/audit" className="text-amber-400 hover:underline">Mack Audit ⚡</Link>
              

<Link
  href="/studio"
  className="px-3 py-1 rounded bg-[#B91C1C] text-white text-xs font-extrabold uppercase tracking-wider hover:bg-red-800 transition"
>
  TV Studio 📺
</Link>
              <Link href="/about" className="hover:text-emerald-400">About</Link>
              <Link href="/privacy-policy" className="hover:text-emerald-400">Privacy Policy</Link>
              <Link href="/contact" className="hover:text-emerald-400">Contact</Link>
            </nav>
          </div>
        </footer>
        <Analytics />
      </body>
    </html>
  );
}
