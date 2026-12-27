
import HomeStudioStrip from "@/components/HomeStudioStrip";
import Link from "next/link";
import DeskVideoPlayer from "@/components/DeskVideoPlayer";
import { FEATURED_EPISODE, STUDIO_GRABS } from "@/lib/studio";

export const metadata = {
  title: "Mack TV Studio | The Charlie V Show",
  description: "Daily Australian sports desk wrap, combat breakdowns, and viral grabs hosted by Charlie V. Wilson.",
};

export default function StudioPage() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      {/* Broadcast Header Banner */}        
      <section className="bg-[#0F172A] text-white border-b-4 border-[#D97706]">
        <div className="max-w-6xl mx-auto px-4 py-8">
          
          
          
                    <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-[#065F46] hover:bg-emerald-800 text-white text-xs font-extrabold uppercase tracking-wider border border-emerald-500/40 transition"
            >
              ← Back to Mack Sports Desk
            </Link>

            <Link
              href="/audit"
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-[#D97706] hover:bg-amber-500 text-slate-950 text-xs font-extrabold uppercase tracking-wider shadow-sm transition"
            >
              Mack Audit ⚡
            </Link>
          </div>




          <div className="flex flex-wrap items-center gap-3 mb-3">
            <span className="bg-[#B91C1C] text-white text-xs font-extrabold uppercase tracking-wider px-2.5 py-1 rounded">
              ON AIR • MACK TV STUDIO
            </span>
            <span className="text-amber-400 text-xs font-bold uppercase tracking-wider">
              #TheCharlieVShow
            </span>
          </div>
          <h1 className="text-3xl md:text-4xl font-black tracking-tight">
            The Charlie V Show
          </h1>
          <p className="text-slate-300 mt-2 max-w-2xl text-sm md:text-base">
            Hosted by <span className="text-white font-semibold">{FEATURED_EPISODE.host}</span>. 
            Unfiltered daily sports wrap across NRL, Boxing, Cricket, AFL, and NFL.
          </p>
        </div>
      </section>
      {/* Main Feature Episode Stage */}
      <section className="max-w-6xl mx-auto px-4 py-8">
        <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-5 md:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <span className="text-xs font-bold uppercase tracking-wider text-[#065F46] bg-emerald-50 px-2.5 py-1 rounded">
              FEATURED DESK BROADCAST • {FEATURED_EPISODE.publishedAt}
            </span>
            <span className="text-xs font-semibold text-slate-500">
              Runtime: {FEATURED_EPISODE.duration}
            </span>
          </div>

          <h2 className="text-xl md:text-2xl font-extrabold text-[#0F172A] mb-4">
            {FEATURED_EPISODE.title}
          </h2>

          <DeskVideoPlayer
            videoUrl={FEATURED_EPISODE.videoUrl}
            headline={FEATURED_EPISODE.title}
          />

          <p className="text-slate-600 text-sm md:text-base mt-4 leading-relaxed">
            {FEATURED_EPISODE.summary}
          </p>
        </div>

        {/* Grabs & Shorts Rail */}
        <div className="mt-10">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg md:text-xl font-black uppercase tracking-tight text-[#0F172A]">
              Desk Grabs &amp; Viral Shorts
            </h3>
            <span className="text-xs font-bold text-[#D97706] uppercase">
              9:16 Quick Hits
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {STUDIO_GRABS.map((grab) => (
              <div
                key={grab.id}
                className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <span className="inline-block bg-[#0F172A] text-[#D97706] text-[11px] font-extrabold uppercase px-2 py-0.5 rounded mb-2">
                    {grab.tag}
                  </span>
                  <h4 className="font-bold text-base text-[#0F172A] mb-3">
                    {grab.title}
                  </h4>
                  <DeskVideoPlayer videoUrl={grab.videoUrl} headline={grab.title} />
                </div>

                <Link
                  href={`/news/${grab.articleSlug}`}
                  className="mt-4 inline-flex items-center justify-center w-full py-2 px-3 rounded-lg bg-[#0F172A] hover:bg-slate-800 text-white text-xs font-bold transition"
                >
                  Read Full Story &amp; Swipe Mode →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

