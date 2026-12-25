import Link from "next/link";
import { FEATURED_EPISODE, STUDIO_GRABS } from "@/lib/studio";

export default function HomeStudioStrip() {
  return (
    <section className="max-w-6xl mx-auto px-4 my-8">
      <div className="bg-[#0F172A] text-white rounded-xl border-2 border-[#D97706] p-5 md:p-6 shadow-md">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <span className="bg-[#B91C1C] text-white text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded">
              MACK TV STUDIO 📺
            </span>
            <span className="text-amber-400 text-xs font-bold uppercase tracking-wider">
              #TheCharlieVShow
            </span>
          </div>

          <Link
            href="/studio"
            className="text-xs font-extrabold uppercase tracking-wider text-amber-400 hover:text-amber-300 transition"
          >
            Enter Full TV Studio →
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mt-4 items-center">
          {/* Flagship Show Card */}
          <div className="lg:col-span-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-400">
              DAILY BROADCAST • HOSTED BY {FEATURED_EPISODE.host.toUpperCase()}
            </span>
            <h2 className="text-xl md:text-2xl font-black text-white mt-1">
              {FEATURED_EPISODE.title}
            </h2>
            <p className="text-slate-300 text-sm mt-2 line-clamp-2">
              {FEATURED_EPISODE.summary}
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Link
                href="/studio"
                className="px-4 py-2 rounded-lg bg-[#B91C1C] hover:bg-red-700 text-white text-xs font-extrabold uppercase tracking-wider transition"
              >
                ▶ Watch Full Desk Show
              </Link>
              <Link
                href="/studio"
                className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold uppercase tracking-wider transition"
              >
                All Desk Grabs &amp; Shorts ({STUDIO_GRABS.length})
              </Link>
            </div>
          </div>

          {/* Quick Grabs Preview */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-lg p-3.5 space-y-2.5">
            <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#D97706]">
              LATEST STUDIO GRABS
            </div>
            {STUDIO_GRABS.map((grab) => (
              <Link
                key={grab.id}
                href="/studio"
                className="block p-2 rounded bg-slate-800/70 hover:bg-slate-800 transition"
              >
                <span className="text-[10px] font-bold text-amber-400 uppercase block">
                  {grab.tag}
                </span>
                <span className="text-xs font-bold text-white line-clamp-1">
                  {grab.title}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
