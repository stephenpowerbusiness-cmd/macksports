'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Flame, Play, Newspaper, ArrowUpRight, Radio } from 'lucide-react';
import { ARTICLES } from '@/lib/articles';

const SCORE_STRIP = [
  { league: 'BOXING', match: 'Paul vs Doumbé', status: 'DEC 24 • DUBAI' },
  { league: 'NFL', match: 'LAR 30 - 23 DAL', status: 'FINAL' },
  { league: 'BOXING', match: 'Cameron vs Mayer II', status: 'DEC 25' },
  { league: 'NRL', match: 'Broncos Off-Season', status: 'BREAKING' },
];

export default function HomePage() {
  const [selectedSport, setSelectedSport] = useState<string>('All');
  const activeSports = ['All', ...Array.from(new Set(ARTICLES.map((a) => a.sport)))];
  const filtered = selectedSport === 'All' ? ARTICLES : ARTICLES.filter((a) => a.sport === selectedSport);
  const [lead, ...rest] = filtered;

  return (
    <div className="min-h-screen bg-blue-950 text-slate-900">
      {/* Breaking Ticker */}
      <div className="bg-red-700 text-white text-xs font-bold uppercase py-1.5 px-4 flex items-center gap-2">
        <span className="bg-amber-400 text-slate-950 px-2 py-0.5 rounded font-black shrink-0">BREAKING</span>
        <p className="truncate">{ARTICLES[0]?.headline}</p>
      </div>

      {/* Broadcast Header */}
      <header className="bg-slate-950 text-white border-b-4 border-amber-400 sticky top-0 z-20">
        <div className="max-w-6xl mx-auto px-4 py-3.5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="bg-amber-400 text-slate-950 font-black px-2.5 py-0.5 rounded text-lg">MACK</span>
            <span className="text-xl font-black uppercase tracking-tight">Sports</span>
          </div>
          <nav className="flex items-center gap-1.5 overflow-x-auto">
            {activeSports.map((sport) => (
              <button
                key={sport}
                onClick={() => setSelectedSport(sport)}
                className={`px-3 py-1 rounded text-xs font-bold uppercase transition ${
                  selectedSport === sport ? 'bg-amber-400 text-slate-950' : 'bg-slate-800 text-slate-200 hover:bg-slate-700'
                }`}
              >
                {sport}
              </button>
            ))}
          </nav>
        </div>

        {/* Live Score / Fixture Strip */}
        <div className="bg-slate-900 border-t border-slate-800 px-4 py-2 overflow-x-auto">
          <div className="max-w-6xl mx-auto flex items-center gap-3">
            <span className="text-[10px] font-black uppercase text-amber-400 flex items-center gap-1 shrink-0">
              <Radio className="w-3 h-3" /> WIRE
            </span>
            {SCORE_STRIP.map((item, i) => (
              <div key={i} className="bg-slate-800 border border-slate-700 rounded px-2.5 py-1 text-xs text-white shrink-0 flex items-center gap-2">
                <span className="text-[10px] font-black text-amber-400">{item.league}</span>
                <span className="font-bold">{item.match}</span>
                <span className="text-[10px] text-slate-400">{item.status}</span>
              </div>
            ))}
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-6 space-y-6">
        {/* AdSense Leaderboard */}
        <div className="bg-blue-900/50 border border-dashed border-blue-400/40 rounded-lg p-2.5 text-center text-xs text-blue-200 uppercase tracking-widest">
          AdSense / Sponsor Leaderboard Slot (728x90)
        </div>

        {/* Hero Lead + Latest Wire Grid */}
        {lead && (
          <div className="grid lg:grid-cols-3 gap-5">
            <article className="lg:col-span-2 bg-white rounded-xl border-t-4 border-amber-400 shadow-lg p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between text-xs font-black uppercase mb-2">
                  <span className="text-red-700 flex items-center gap-1"><Flame className="w-3.5 h-3.5" /> LEAD STORY • {lead.sport}</span>
                  <span className="text-slate-400">{lead.publishedAt}</span>
                </div>
                <Link href={`/news/${lead.slug}`}>
                  <h1 className="text-2xl md:text-3xl font-black text-slate-950 leading-tight hover:text-red-700 transition mb-3">
                    {lead.headline}
                  </h1>
                </Link>
                <p className="text-sm text-slate-600 leading-relaxed mb-5">{lead.summary}</p>
              </div>
              <div className="pt-4 border-t border-slate-100 flex items-center gap-3">
                <Link href={`/news/${lead.slug}?mode=story`} className="inline-flex items-center gap-1.5 bg-slate-950 text-white text-xs font-bold px-4 py-2 rounded-lg hover:bg-red-700 transition">
                  <Play className="w-3.5 h-3.5 text-amber-400" /> Swipe Story Mode
                </Link>
                <Link href={`/news/${lead.slug}`} className="inline-flex items-center gap-1 text-xs font-bold text-slate-700 hover:text-slate-950">
                  <Newspaper className="w-3.5 h-3.5" /> Full Read <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </article>

            {/* Right Rail: Latest Wire + Ad Box */}
            <aside className="space-y-4">
              <div className="bg-white rounded-xl p-4 shadow">
                <h2 className="text-xs font-black uppercase tracking-wider text-slate-900 border-b border-slate-200 pb-2 mb-3">
                  Latest Desk Dispatches
                </h2>
                <div className="space-y-3">
                  {ARTICLES.map((a) => (
                    <Link key={a.slug} href={`/news/${a.slug}`} className="block group">
                      <span className="text-[10px] font-black uppercase text-red-700">{a.sport}</span>
                      <p className="text-sm font-bold text-slate-900 group-hover:text-red-700 leading-snug">{a.headline}</p>
                    </Link>
                  ))}
                </div>
              </div>
              <div className="bg-blue-900/50 border border-dashed border-blue-400/40 rounded-xl p-6 text-center text-xs text-blue-200 uppercase">
                Sidebar Ad Slot (300x250)
              </div>
            </aside>
          </div>
        )}

        {/* Secondary Stories Grid */}
        {rest.length > 0 && (
          <div className="grid md:grid-cols-2 gap-5">
            {rest.map((article) => (
              <article key={article.slug} className="bg-white rounded-xl shadow p-5 flex flex-col justify-between">
                <div>
                  <span className="text-xs font-black uppercase text-red-700">{article.sport} • {article.publishedAt}</span>
                  <Link href={`/news/${article.slug}`}>
                    <h3 className="text-lg font-black text-slate-900 hover:text-red-700 mt-1 mb-2">{article.headline}</h3>
                  </Link>
                  <p className="text-sm text-slate-600 mb-4">{article.summary}</p>
                </div>
                <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                  <Link href={`/news/${article.slug}?mode=story`} className="inline-flex items-center gap-1 bg-slate-900 text-white text-xs font-bold px-3 py-1.5 rounded-lg">
                    <Play className="w-3 h-3 text-amber-400" /> Swipe Story
                  </Link>
                  <Link href={`/news/${article.slug}`} className="text-xs font-bold text-slate-700">Full Read →</Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
