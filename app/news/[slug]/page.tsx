'use client';
import { Suspense, use, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { ArrowLeft, Smartphone, BookOpen, Bell, CheckCircle2 } from 'lucide-react';
import { ARTICLES } from '@/lib/articles';
import ArticleTwoHookPlayer from '@/components/ArticleTwoHookPlayer';

function getSportBadge(sport: string) {
  const s = sport.trim().toLowerCase();
  if (s === 'cricket') return { icon: '🏏', label: 'CRICKET DESK' };
  if (s === 'racing') return { icon: '🏇', label: 'RACING WIRE' };
  if (s === 'nrl' || s === 'afl') return { icon: '🏉', label: `${sport.toUpperCase()} DESK` };
  if (s === 'nfl') return { icon: '🏈', label: 'NFL WIRE' };
  if (s === 'nba') return { icon: '🏀', label: 'NBA WIRE' };
  if (s === 'mlb') return { icon: '⚾', label: 'MLB WIRE' };
  if (s === 'epl' || s === 'mls' || s === 'soccer') return { icon: '⚽', label: 'FOOTBALL WIRE' };
  if (s === 'boxing' || s === 'combat') return { icon: '🥊', label: 'COMBAT DESK' };
  return { icon: '⚡', label: `${sport.toUpperCase()} DESK` };
}

function ArticleContent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const searchParams = useSearchParams();
  const [storyMode, setStoryMode] = useState(searchParams.get('mode') === 'story');
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const article = ARTICLES.find((a) => a.slug === slug) || ARTICLES[0];
  const badge = getSportBadge(article.sport);

  if (storyMode) {
    return (
      <div className="h-screen w-full bg-slate-950 text-white overflow-y-scroll snap-y snap-mandatory relative">
        <div className="fixed top-0 left-0 right-0 z-30 p-4 flex items-center justify-between bg-gradient-to-b from-slate-950/90 to-transparent">
          <Link href="/" className="inline-flex items-center gap-1 text-xs font-bold bg-slate-800/90 px-3 py-1.5 rounded-full">
            <ArrowLeft className="w-3.5 h-3.5" /> Mack Sports
          </Link>
          <button
            onClick={() => setStoryMode(false)}
            className="inline-flex items-center gap-1 text-xs font-bold bg-amber-400 text-slate-950 px-3 py-1.5 rounded-full"
          >
            <BookOpen className="w-3.5 h-3.5" /> Full Article
          </button>
        </div>

        {article.slides.map((slide, idx) => (
          <section key={idx} className="h-screen w-full snap-start flex flex-col justify-center px-6 max-w-md mx-auto">
            <span className="text-amber-400 text-xs font-black tracking-widest uppercase mb-2">
              {slide.tag} • {idx + 1}/{article.slides.length}
            </span>
            <h2 className="text-3xl font-black leading-tight mb-4">{slide.title}</h2>
            <p className="text-slate-200 text-base leading-relaxed">{slide.body}</p>
            <p className="text-slate-400 text-xs mt-10 uppercase tracking-widest">Swipe up for next ↑</p>
          </section>
        ))}

        <section className="h-screen w-full snap-start flex flex-col justify-center px-6 max-w-md mx-auto space-y-6">
          <div className="bg-white text-slate-900 rounded-xl p-4 text-center border-2 border-amber-400">
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Sponsored Slot</span>
            <p className="font-black text-sm mt-1">Full-Screen Vertical Story Ad Placement</p>
          </div>
          <div className="bg-slate-900 border border-slate-700 rounded-xl p-5">
            <div className="flex items-center gap-2 text-amber-400 font-black text-xs uppercase mb-2">
              <Bell className="w-4 h-4" /> Mack Sports Daily Drop
            </div>
            <h3 className="text-xl font-black mb-2">Never miss a breaking call.</h3>
            {subscribed ? (
              <p className="text-emerald-400 text-sm font-bold flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" /> You’re on the 7 AM breaking list.
              </p>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (email) setSubscribed(true);
                }}
                className="flex gap-2 mt-3"
              >
                <input
                  type="email"
                  required
                  placeholder="Enter your email..."
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 px-3 py-2 rounded-lg bg-slate-800 text-white text-sm border border-slate-600"
                />
                <button type="submit" className="bg-amber-400 text-slate-950 font-black text-xs px-4 py-2 rounded-lg uppercase">
                  Join
                </button>
              </form>
            )}
          </div>
        </section>
      </div>
    );
  }
  return (
    <div className="min-h-screen bg-white text-slate-900">
      {/* Fox-Style Dark Broadcast Top Bar with Dynamic Sport Badge */}
      <header className="bg-[#0F172A] text-white border-b-2 border-slate-800">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between gap-3">
          <Link href="/" className="inline-flex items-center gap-2.5 group">
            <div className="relative bg-slate-950 border-2 border-amber-400 px-2.5 py-1 rounded-md flex items-center gap-1.5">
              <span className="font-black text-sm tracking-tight text-white">MACK</span>
              <span className="font-black text-sm tracking-tight text-amber-400">SPORTS</span>
              <span className="text-base leading-none ml-0.5" aria-hidden="true">
                {badge.icon}
              </span>
            </div>
            <span className="hidden sm:inline-flex items-center gap-1 text-xs font-bold text-slate-300 group-hover:text-white transition">
              <ArrowLeft className="w-3.5 h-3.5" /> Main Desk
            </span>
          </Link>

          <div className="flex items-center gap-2">
            <Link
              href="/audit"
              className="hidden sm:inline-block bg-slate-800 hover:bg-slate-700 text-amber-400 border border-amber-500/40 text-xs font-black px-3 py-1.5 rounded-lg uppercase tracking-wider transition"
            >
              Mack Audit ⚡
            </Link>
            <button
              onClick={() => setStoryMode(true)}
              className="inline-flex items-center gap-1.5 bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-black px-3 py-1.5 rounded-lg transition cursor-pointer"
            >
              <Smartphone className="w-3.5 h-3.5" /> Swipe Story
            </button>
          </div>
        </div>

        {/* Crimson & Gold Desk Sub-Strip */}
        <div className="bg-red-700 text-white text-[11px] font-black uppercase tracking-wider py-1.5 px-4">
          <div className="max-w-5xl mx-auto flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 truncate">
              <span className="text-amber-300">{badge.icon} {badge.label}</span>
              <span>•</span>
              <span>{article.publishedAt}</span>
              <span className="hidden sm:inline">• MACKSPORTS.COM.AU EXCLUSIVE</span>
            </div>
            <span className="shrink-0 text-amber-200">{article.readTime}</span>
          </div>
        </div>
      </header>

      {/* Crisp White Editorial Body + Right-Rail Desk Stats */}
      <main className="max-w-5xl mx-auto px-4 py-7">
        <nav className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-1.5">
          <Link href="/" className="hover:text-slate-700">Home</Link>
          <span>›</span>
          <span className="text-red-700">{article.sport}</span>
          <span>›</span>
          <span>Analysis &amp; Desk Report</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left 8 Columns: Main Article */}
          <article className="lg:col-span-8 space-y-5">
            <div className="space-y-3 border-b border-slate-200 pb-5">
              <span className="inline-flex items-center gap-1.5 bg-amber-400 text-slate-950 text-[11px] font-black uppercase px-2.5 py-0.5 rounded">
                {badge.icon} {article.sport}
              </span>
              <h1 className="text-2xl sm:text-4xl font-black tracking-tight text-slate-950 leading-tight">
                {article.headline}
              </h1>
              <p className="text-base sm:text-lg text-slate-600 font-medium leading-snug">
                {article.summary}
              </p>
              <div className="text-xs font-bold text-slate-500 pt-1">
                By <span className="text-slate-900">{article.author}</span> • Published {article.publishedAt} • {article.readTime}
              </div>
            </div>

            <ArticleTwoHookPlayer
              articleSlug={article.slug}
              leadVideoUrl={article.leadVideoUrl || article.videoUrl}
              leadVideoTitle={article.leadVideoTitle}
            />

            <div className="bg-slate-50 border border-dashed border-slate-300 rounded-lg p-3 text-center text-[11px] font-bold text-slate-400 uppercase tracking-wider">
              In-Article Display Ad Slot (Responsive)
            </div>

            <div className="space-y-4 text-slate-800 leading-relaxed text-base sm:text-[17px]">
              {article.content.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </article>

          {/* Right 4 Columns: Fox-Style "By The Numbers" Key Takeaways Rail */}
          <aside className="lg:col-span-4 space-y-5 lg:sticky lg:top-6">
            <div className="rounded-xl border-2 border-slate-900 bg-white overflow-hidden shadow-sm">
              <div className="bg-slate-900 text-white px-4 py-2.5 flex items-center justify-between border-b-2 border-red-600">
                <span className="text-xs font-black uppercase tracking-wider">
                  {badge.icon} Desk Breakdown
                </span>
                <span className="text-[10px] font-bold text-amber-400 uppercase">Key Angles</span>
              </div>
              <div className="divide-y divide-slate-200">
                {article.slides.map((slide, idx) => (
                  <div key={idx} className="p-4 space-y-1">
                    <span className="text-[10px] font-black uppercase tracking-wider text-red-700">
                      {slide.tag}
                    </span>
                    <h3 className="text-sm font-black text-slate-950 leading-snug">
                      {slide.title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {slide.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl bg-slate-950 text-white p-4 border-l-4 border-amber-400 space-y-2">
              <p className="text-[11px] font-black uppercase tracking-wider text-amber-400">
                ⚡ Charlie V. Wilson Watchdog
              </p>
              <p className="text-xs text-slate-300 leading-relaxed">
                Checking {article.sport} markets or player props? Strip out hidden bookie hold before you take a price.
              </p>
              <Link
                href="/audit"
                className="inline-block mt-1 bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-black px-3 py-1.5 rounded uppercase tracking-wider transition"
              >
                Open Mack Audit →
              </Link>
            </div>
          </aside>
        </div>

        {/* Existing 3-Part Series Arc Box */}
        {article.series && (
          <div className="mt-8 rounded-xl border border-slate-200 bg-slate-50 p-5">
            <div className="mb-3 flex items-center justify-between border-b border-slate-200 pb-2">
              <span className="text-xs font-extrabold tracking-wider text-emerald-800 uppercase">
                ⚡ Desk Series • {article.series.name}
              </span>
              <span className="rounded bg-amber-100 px-2 py-0.5 text-[11px] font-bold text-amber-800">
                3-PART ARC
              </span>
            </div>
            <div className="space-y-2.5">
              {article.series.items.map((item) => {
                const isCurrent = item.slug === article.slug;
                const isLive = item.status === 'LIVE';
                return (
                  <div
                    key={item.slug}
                    className={`flex items-center justify-between rounded-md border px-3.5 py-2.5 text-sm ${
                      isCurrent
                        ? 'border-emerald-700 bg-white font-semibold text-slate-900'
                        : 'border-slate-200 bg-white text-slate-700'
                    }`}
                  >
                    <div className="pr-3">
                      <span className="mr-2 text-xs font-bold text-emerald-800">{item.part}:</span>
                      {isLive && !isCurrent ? (
                        <Link
                          href={`/news/${item.slug}`}
                          className="underline decoration-emerald-700/40 underline-offset-2 hover:text-emerald-800"
                        >
                          {item.title}
                        </Link>
                      ) : (
                        <span>{item.title}</span>
                      )}
                    </div>
                    <span
                      className={`shrink-0 rounded px-2 py-0.5 text-[11px] font-bold ${
                        isCurrent
                          ? 'bg-emerald-800 text-white'
                          : isLive
                          ? 'bg-slate-200 text-slate-700'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {isCurrent ? 'READING' : isLive ? 'READ →' : 'QUEUED'}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense fallback={<div className="p-8 text-center">Loading article...</div>}>
      <ArticleContent params={params} />
    </Suspense>
  );
}
