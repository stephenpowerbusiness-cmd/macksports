import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Analytics } from '@vercel/analytics/react';
import Link from 'next/link';
import { Analytics } from "@vercel/analytics/next";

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
      

      <body className="min-h-full flex flex-col">
               {children}

        <footer className="bg-slate-950 text-slate-400 border-t-4 border-emerald-600 mt-16 text-xs">
          {/* ...keep your existing footer code... */}
        </footer>
        <Analytics />
      </body>


<footer className="bg-slate-950 text-slate-400 border-t-4 border-emerald-600 mt-12">
  <div className="max-w-6xl mx-auto px-4 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
    <div>
      <span className="font-black text-white tracking-wider">MACK SPORTS</span>
      <span className="ml-2">© 2026 Velocity Matrix • Brisbane, QLD, Australia</span>
    </div>
    <nav className="flex flex-wrap items-center gap-5 font-bold text-slate-300">
      <Link href="/" className="hover:text-emerald-400">Home</Link>
      <Link href="/audit" className="text-amber-400 hover:underline">Mack Audit ⚡</Link>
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
