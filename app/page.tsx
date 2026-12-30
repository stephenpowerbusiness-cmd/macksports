'use client';
import RoosterNavDropdown from '@/components/RoosterNavDropdown';
import { useState, useRef } from 'react';
import Link from 'next/link';
import { Flame, Play, Newspaper, ArrowUpRight, Radio } from 'lucide-react';
import { ARTICLES } from '@/lib/articles';
import GladAiAd from '@/components/GladAiAd';
import LiveBroadcastHero from '@/components/LiveBroadcastHero';

const SCORE_STRIP = [
  { league: 'NRL', match: 'Walsh 3 Viral Clips', status: 'LEAD', slug: 'reece-walsh-three-viral-clips-19-months' },
  { league: 'CRICKET', match: 'Khawaja / Lyon Reset', status: 'BOXING DAY', slug: 'usman-khawaja-hidden-checkmate-nathan-lyon' },
  { league: 'BOXING' , match: 'Doumbé KO6 Paul • KSI Chaos', status: 'LIVE', slug: 'cedric-doumbe-knocks-out-jake-paul-round-6-dubai-ksi-fallout' },
  { league: 'CRICKET', match: 'Sixers SCG Reality Check', status: 'BBL|16', slug: 'sydney-sixers-scg-reality-check-bbl16' },
];


const PINNED_SPORTS = [
  'All',
  'Racing',
  'NRL',
  'AFL',
  'Cricket',
  'NBA',
  'NFL',
  'MLB',
  'MLS',
  'EPL',
  'Boxing',
  'Combat',
];

export default function HomePage() {
  const [selectedSport, setSelectedSport] = useState<string>('All');

   const feedRef = useRef<HTMLDivElement>(null);

  const handleSelectSport = (sport: string) => {
    setSelectedSport(sport);
    if (feedRef.current) {
      const yOffset = -110;
      const y = feedRef.current.getBoundingClientRect().top + window.scrollY + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  const matchesSport = (articleSport: string, filter: string) => {
    const s = articleSport.trim().toLowerCase();
    const f = filter.trim().toLowerCase();
    if (f === 'all') return true;
    if (f === 'epl') return s === 'epl' || s === 'soccer';
    return s === f;
  };

  const filtered = ARTICLES.filter((a) => matchesSport(a.sport, selectedSport));
  const [lead, ...rest] = filtered;

    return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      {/* Fox-Style Dual Breaking News Bar */}
      <div className="bg-red-700 text-white text-xs sm:text-sm font-bold uppercase border-b-2 border-red-950 shadow-md overflow-hidden">

        <style>{`
          @keyframes mackWire {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          .mack-wire-track {
            display: flex;
            width: max-content;
            animation: mackWire 32s linear infinite;
          }
          .mack-wire-track:hover {
            animation-play-state: paused;
          }
        `}</style>
        <div className="max-w-6xl mx-auto px-4 py-2.5 flex items-center gap-3 overflow-hidden">
          {/* Zone 1: Stationary #1 Headline */}
          <div className="flex items-center gap-2 shrink-0 max-w-[55%] sm:max-w-[45%]">
            <span className="bg-white text-red-700 px-2 py-0.5 rounded font-black tracking-wider text-xs shrink-0">
              BREAKING
            </span>
            {ARTICLES[0] && (
              <Link
              href={`/news/${ARTICLES[0].slug}`}
                className="truncate font-black hover:underline"
              >
                {ARTICLES[0].headline}
              </Link>
            )}
          </div>

          <span className="text-amber-300 font-black shrink-0">|</span>

          {/* Zone 2: Single-Line Scrolling Wire */}
          <div className="flex-1 overflow-hidden">
            <div className="mack-wire-track items-center gap-8">
              {[...ARTICLES.slice(1, 6), ...ARTICLES.slice(1, 6)].map((item, idx) => (
                <Link
                  key={`${item.slug}-${idx}`}
                  href={`/news/${item.slug}`}
                  className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 text-red-50 hover:text-white"
                >
                  <span className="text-amber-300 font-black">• {item.sport}:</span>
                  <span>{item.headline}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>


      {/* Ghost Media Forest Green Header */}
      <header className="bg-emerald-950 text-white border-b-4 border-emerald-500 sticky top-0 z-20">
        <div className="max-w-6xl mx-auto px-4 py-3.5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="bg-emerald-500 text-slate-950 font-black px-2.5 py-0.5 rounded text-lg">MACK</span>
            <span className="text-xl font-black uppercase tracking-tight">Sports</span>
          </div>
          <nav className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-1 md:pb-0 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
            {PINNED_SPORTS.map((sport) => (
              <button
                key={sport}
                onClick={() => setSelectedSport(sport)}
                className={`px-3 py-1 rounded text-xs font-bold uppercase shrink-0 transition ${
                  selectedSport === sport
                    ? 'bg-emerald-500 text-slate-950'
                    : 'bg-emerald-900/70 text-emerald-100 hover:bg-emerald-800'
                }`}
              >
                {sport}
              </button>
            ))}
            <div className="flex items-center gap-2.5 shrink-0 pl-1">
              <Link
                href="/audit"
                className="bg-slate-800 hover:bg-slate-700 text-amber-400 border border-amber-500/40 font-black text-xs px-3 py-1.5 rounded-lg uppercase tracking-wider whitespace-nowrap transition"
              >
                Mack Audit ⚡
              </Link>
              <RoosterNavDropdown />
            </div>
          </nav>
        </div>
      </header>


      <LiveBroadcastHero />


      <main className="max-w-6xl mx-auto px-4 py-6 space-y-6">
        {/* AdSense Leaderboard */}
       
<GladAiAd variant="leaderboard" />

               {/* Main Two-Column Broadcast Layout */}
        {lead && (
          <div className="grid lg:grid-cols-3 gap-5 items-start">
            {/* Left Column (2/3 width): Lead Story + Secondary Stories stacked tightly */}
            <div className="lg:col-span-2 space-y-5">
             
              <article className="bg-white rounded-xl border-t-4 border-emerald-600 shadow-sm p-6 flex flex-col">
                <div>
                  <div className="flex items-center justify-between text-xs font-black uppercase mb-2">
                    <span className="text-red-700 flex items-center gap-1">
                      <Flame className="w-3.5 h-3.5" /> LEAD STORY • {lead.sport}
                    </span>
                    <span className="text-slate-400">{lead.publishedAt}</span>
                  </div>
                  <Link href={`/news/${lead.slug}`}>
                    <h1 className="text-2xl md:text-3xl font-black text-slate-950 leading-tight hover:text-emerald-800 transition mb-3">
                      {lead.headline}
                    </h1>
                  </Link>
                  <p className="text-sm text-slate-600 leading-relaxed mb-5">{lead.summary}</p>
                </div>
                <div className="pt-4 border-t border-slate-100 flex items-center gap-3">
                  <Link
                    href={`/news/${lead.slug}?mode=story`}
                    className="inline-flex items-center gap-1.5 bg-emerald-950 text-white text-xs font-bold px-4 py-2 rounded-lg hover:bg-emerald-800 transition"
                  >
                    <Play className="w-3.5 h-3.5 text-emerald-400" /> Swipe Story Mode
                  </Link>
                  <Link
                    href={`/news/${lead.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-bold text-slate-700 hover:text-slate-950"
                  >
                    <Newspaper className="w-3.5 h-3.5" /> Full Read <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>

              {/* Secondary Stories Grid tucked directly below Lead Story */}
              {rest.length > 0 && (
                <div className="grid md:grid-cols-2 gap-5 items-start">
                  {rest.map((article) => (
                    <article
                      key={article.slug}
                      className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 flex flex-col"
                    >
                      <div>
                        <span className="text-xs font-black uppercase text-red-700">
                          {article.sport} • {article.publishedAt}
                        </span>
                        <Link href={`/news/${article.slug}`}>
                          <h3 className="text-lg font-black text-slate-900 hover:text-emerald-800 mt-1 mb-2">
                            {article.headline}
                          </h3>
                        </Link>
                        <p className="text-sm text-slate-600 mb-4">{article.summary}</p>
                      </div>
                      <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                        <Link
                          href={`/news/${article.slug}?mode=story`}
                          className="inline-flex items-center gap-1 bg-emerald-950 text-white text-xs font-bold px-3 py-1.5 rounded-lg"
                        >
                          <Play className="w-3 h-3 text-emerald-400" /> Swipe Story
                        </Link>
                        <Link href={`/news/${article.slug}`} className="text-xs font-bold text-slate-700">
                          Full Read →
                        </Link>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>

            {/* Right Rail (1/3 width): Latest Wire + Ad Box */}
            <aside className="space-y-4">
              <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
                <h2 className="text-xs font-black uppercase tracking-wider text-emerald-950 border-b border-slate-200 pb-2 mb-3">
                  Latest Desk Dispatches
                </h2>
                <div className="space-y-3">
                  {ARTICLES.slice(0, 7).map((a) => (
                    <Link key={a.slug} href={`/news/${a.slug}`} className="block group">
                      <span className="text-[10px] font-black uppercase text-red-700">{a.sport}</span>
                      <p className="text-sm font-bold text-slate-900 group-hover:text-emerald-800 leading-snug">
                        {a.headline}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>
              <GladAiAd variant="sidebar" />
            </aside>
          </div>
        )}
      </main>
    </div>
  );
}
