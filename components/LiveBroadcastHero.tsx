'use client';

import React, { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { FEATURED_EPISODE, STUDIO_GRABS } from '@/lib/studio';

type BroadcastChannelItem = {
  id: string;
  tag: string;
  title: string;
  videoId: string;
  articleSlug?: string;
  durationSec: number;
};

function extractYouTubeId(url: string): string {
  if (!url) return '';
  const shortsMatch = url.match(/youtube\.com\/shorts\/([a-zA-Z0-9_-]{11})/);
  if (shortsMatch) return shortsMatch[1];
  const watchMatch = url.match(/[?&]v=([a-zA-Z0-9_-]{11})/);
  if (watchMatch) return watchMatch[1];
  const shortUrlMatch = url.match(/youtu\.be\/([a-zA-Z0-9_-]{11})/);
  if (shortUrlMatch) return shortUrlMatch[1];
  return '';
}

export default function LiveBroadcastHero() {
  const playlist: BroadcastChannelItem[] = useMemo(() => {
    const items: BroadcastChannelItem[] = [];
    const featId = extractYouTubeId(FEATURED_EPISODE.videoUrl);
    if (featId) {
      items.push({
        id: FEATURED_EPISODE.id,
        tag: 'LEAD DESK • CRICKET',
        title: FEATURED_EPISODE.title,
        videoId: featId,
        articleSlug: FEATURED_EPISODE.relatedSlug,
        durationSec: 18,
      });
    }
    STUDIO_GRABS.forEach((grab) => {
      const vid = extractYouTubeId(grab.videoUrl);
      if (vid) {
        items.push({
          id: grab.id,
          tag: grab.tag,
          title: grab.title,
          videoId: vid,
          articleSlug: grab.articleSlug,
          durationSec: 15,
        });
      }
    });
    return items;
  }, []);

  const [activeIndex, setActiveIndex] = useState(0);
  const [isMuted, setIsMuted] = useState(true);
  const [autoCycle, setAutoCycle] = useState(true);
  const [preferredTag, setPreferredTag] = useState<string | null>(null);

  // GemCo Pilot: Load saved sport preference on mount
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem('mack_gemco_sport');
      if (saved) setPreferredTag(saved);
    } catch {}
  }, []);

  // Auto-advance channels like a continuous 24/7 CNN broadcast desk
  useEffect(() => {
    if (!autoCycle || playlist.length <= 1) return;
    const current = playlist[activeIndex] || playlist[0];
    const timer = setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % playlist.length);
    }, (current?.durationSec || 16) * 1000);
    return () => clearTimeout(timer);
  }, [activeIndex, autoCycle, playlist]);

  if (playlist.length === 0) return null;

  const activeItem = playlist[activeIndex] || playlist[0];

    const embedSrc = "https://youtube.com" + "/embed/" + activeItem.videoId + `?autoplay=1&mute=${isMuted ? 1 : 0}&loop=1&playlist=${activeItem.videoId}&rel=0&modestbranding=1&playsinline=1`;


  const selectChannel = (idx: number, tag: string) => {
    setActiveIndex(idx);
    setPreferredTag(tag);
    try {
      window.localStorage.setItem('mack_gemco_sport', tag);
    } catch {}
  };
  return (
    <section className="bg-[#0F172A] text-white border-b-4 border-[#D97706]">
      <div className="max-w-6xl mx-auto px-4 py-6">
        {/* Top Broadcast Network Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 bg-red-600 text-white text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded">
              <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
              24/7 LIVE DESK
            </span>
            <span className="text-xs font-extrabold uppercase tracking-wider text-amber-400">
              {activeItem.tag}
            </span>
            {preferredTag && (
              <span className="hidden sm:inline-block text-[10px] font-bold uppercase tracking-wider bg-white/10 text-emerald-300 px-2 py-0.5 rounded">
                GemCo Pilot: Tailored
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setAutoCycle((prev) => !prev)}
              className="text-[11px] font-bold uppercase tracking-wider bg-white/10 hover:bg-white/20 text-slate-200 px-2.5 py-1 rounded border border-white/15 transition"
            >
              {autoCycle ? '⟳ Auto-Feed ON' : '⏸ Feed Locked'}
            </button>
            <Link
              href="/studio"
              className="text-[11px] font-black uppercase tracking-wider bg-[#065F46] hover:bg-emerald-800 text-white px-2.5 py-1 rounded transition"
            >
              Full Studio →
            </Link>
          </div>
        </div>

        {/* Main Broadcast Split Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Left 7 Cols: Live Auto-Playing Video Screen + Fox Glass Overlay */}
          <div className="lg:col-span-7 relative rounded-xl overflow-hidden bg-black border border-white/15 shadow-lg min-h-[340px] sm:min-h-[400px] flex flex-col justify-between">
           
                       <iframe
              key={`${activeItem.videoId}-${isMuted}`}
              src={embedSrc}
              title={activeItem.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="absolute inset-0 w-full h-full object-cover pointer-events-none"
            />


            {/* Discreet Fox-Style Top-Right Network Bug + Unmute Pill */}
            <div className="relative z-10 p-3 flex items-center justify-between bg-gradient-to-b from-black/75 to-transparent">
              <button
                type="button"
                onClick={() => setIsMuted((prev) => !prev)}
                className="bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs uppercase tracking-wider px-3 py-1.5 rounded-lg shadow transition"
              >
                {isMuted ? '🔊 Tap to Unmute' : '🔇 Mute Desk'}
              </button>
              <span className="text-[10px] font-black uppercase tracking-[0.22em] text-white/60 select-none">
                MACK SPORTS TV
              </span>
            </div>

            {/* Translucent Lower-Third Headline Overlay */}
            <div className="relative z-10 p-4 bg-slate-950/85 backdrop-blur-md border-t border-white/15">
              <p className="text-sm sm:text-base font-black text-white leading-snug">
                {activeItem.title}
              </p>
              {activeItem.articleSlug && (
                <Link
                  href={`/news/${activeItem.articleSlug}`}
                  className="inline-block mt-1.5 text-xs font-extrabold text-amber-400 hover:text-amber-300"
                >
                  Open Full Desk Breakdown →
                </Link>
              )}
            </div>
          </div>

          {/* Right 5 Cols: Up-Next Broadcast Channel Queue */}
          <div className="lg:col-span-5 bg-slate-900/90 border border-white/15 rounded-xl p-4 flex flex-col justify-between space-y-3">
            <div className="flex items-center justify-between border-b border-white/10 pb-2">
              <span className="text-xs font-black uppercase tracking-wider text-amber-400">
                On Air &amp; Up Next
              </span>
              <span className="text-[10px] font-bold text-slate-400">
                {activeIndex + 1} of {playlist.length}
              </span>
            </div>

            <div className="space-y-2 flex-1">
              {playlist.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => selectChannel(idx, item.tag)}
                    className={`w-full text-left p-3 rounded-lg border transition flex items-start gap-3 ${
                      isActive
                        ? 'bg-emerald-950/80 border-amber-400 text-white'
                        : 'bg-slate-800/60 border-white/10 text-slate-300 hover:bg-slate-800'
                    }`}
                  >
                    <span
                      className={`text-[10px] font-black px-2 py-0.5 rounded shrink-0 mt-0.5 ${
                        isActive ? 'bg-amber-400 text-slate-950' : 'bg-slate-700 text-slate-300'
                      }`}
                    >
                      {isActive ? 'LIVE' : `CH ${idx + 1}`}
                    </span>
                    <div className="min-w-0">
                      <div className="text-[10px] font-bold uppercase tracking-wider text-emerald-400 truncate">
                        {item.tag}
                      </div>
                      <div className="text-xs font-bold leading-snug line-clamp-2">
                        {item.title}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Broadcast News Crawl Strip */}
        <div className="mt-4 bg-[#065F46] border border-emerald-400/30 rounded-lg px-3 py-2 flex items-center gap-3 overflow-hidden">
          <span className="bg-amber-400 text-slate-950 text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded shrink-0">
            DESK WIRE
          </span>
          <div className="text-xs font-bold text-white truncate">
            MCG DAY 2 STUMPS: NZ 3/109 TRAIL AUSTRALIA 228 BY 119 • DOUMBÉ KO6 JAKE PAUL IN DUBAI • PREMIER LEAGUE 3-WAY DRAW OVERROUND ALERT • RUN YOUR MULTI ON MACK AUDIT ⚡
          </div>
        </div>
      </div>
    </section>
  );
}
