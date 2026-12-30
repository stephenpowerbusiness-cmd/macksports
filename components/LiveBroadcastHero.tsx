'use client';

import React, { useState, useEffect, useRef } from 'react';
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
  const embedMatch = url.match(/youtube\.com\/embed\/([a-zA-Z0-9_-]{11})/);
  if (embedMatch) return embedMatch[1];
  const shortsMatch = url.match(/youtube\.com\/shorts\/([a-zA-Z0-9_-]{11})/);
  if (shortsMatch) return shortsMatch[1];
  const watchMatch = url.match(/[?&]v=([a-zA-Z0-9_-]{11})/);
  if (watchMatch) return watchMatch[1];
  const shortUrlMatch = url.match(/youtu\.be\/([a-zA-Z0-9_-]{11})/);
  if (shortUrlMatch) return shortUrlMatch[1];
  return '';
}

function buildPlaylist(): BroadcastChannelItem[] {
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
    if (vid && vid !== featId) {
      items.push({
        id: grab.id,
        tag: grab.tag,
        title: grab.title,
        videoId: vid,
        articleSlug: grab.articleSlug,
        durationSec: 16,
      });
    }
  });
  return items;
}

const PLAYLIST = buildPlaylist();

export default function LiveBroadcastHero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMuted, setIsMuted] = useState(true);
  const [autoCycle, setAutoCycle] = useState(true);
  const iframeRef = useRef<HTMLIFrameElement | null>(null);

  const activeItem = PLAYLIST[activeIndex] || PLAYLIST[0];

  useEffect(() => {
    if (!autoCycle || PLAYLIST.length <= 1) return;
    const timer = setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % PLAYLIST.length);
    }, (activeItem?.durationSec || 16) * 1000);
    return () => clearTimeout(timer);
  }, [activeIndex, autoCycle, activeItem?.durationSec]);

  if (!activeItem) return null;

  const sendPlayerCommand = (func: string) => {
    try {
      iframeRef.current?.contentWindow?.postMessage(
        JSON.stringify({ event: 'command', func, args: [] }),
        '*'
      );
    } catch {}
  };

  const handleToggleSound = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    sendPlayerCommand('playVideo');
    sendPlayerCommand(nextMuted ? 'mute' : 'unMute');
  };

  const selectChannel = (idx: number) => {
    setActiveIndex(idx);
    setTimeout(() => {
      sendPlayerCommand('playVideo');
      sendPlayerCommand(isMuted ? 'mute' : 'unMute');
    }, 400);
  };

  const embedUrl = new URL(`https://youtube.com{activeItem.videoId}`);
  embedUrl.searchParams.set('autoplay', '1');
  embedUrl.searchParams.set('mute', isMuted ? '1' : '0');
  embedUrl.searchParams.set('enablejsapi', '1');
  embedUrl.searchParams.set('loop', '1');
  embedUrl.searchParams.set('playlist', activeItem.videoId);
  embedUrl.searchParams.set('rel', '0');
  embedUrl.searchParams.set('modestbranding', '1');
  embedUrl.searchParams.set('playsinline', '1');
  const embedSrc = embedUrl.toString();


  return (
    <section className="bg-[#0F172A] text-white border-b-4 border-[#D97706]">
      <div className="max-w-6xl mx-auto px-4 py-6">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 bg-red-600 text-white text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded">
              <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
              24/7 LIVE DESK
            </span>
            <span className="text-xs font-extrabold uppercase tracking-wider text-amber-400">
              {activeItem.tag}
            </span>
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







        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          <div className="lg:col-span-7 relative rounded-xl overflow-hidden bg-black border border-white/15 shadow-lg min-h-[340px] sm:min-h-[400px] flex flex-col justify-between">
            <iframe
              ref={iframeRef}
              key={activeItem.videoId}
              src={embedSrc}
              title={activeItem.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="absolute inset-0 w-full h-full object-cover"

            />

            <div className="relative z-10 p-3 flex items-center justify-between bg-gradient-to-b from-black/75 to-transparent">
              <button
                type="button"
                onClick={handleToggleSound}
                className={`font-black text-xs uppercase tracking-wider px-3.5 py-1.5 rounded-lg shadow active:scale-95 transition ${
                  isMuted
                    ? 'bg-amber-400 hover:bg-amber-300 text-slate-950'
                    : 'bg-[#065F46] hover:bg-emerald-700 text-white border border-emerald-400/50'
                }`}
              >
                {isMuted ? '🔊 Tap to Unmute' : '🔇 Sound ON • Mute'}
              </button>
              <span className="text-[10px] font-black uppercase tracking-[0.22em] text-white/60 select-none">
                MACK SPORTS TV
              </span>
            </div>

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

          <div className="lg:col-span-5 bg-slate-900/90 border border-white/15 rounded-xl p-4 flex flex-col justify-between space-y-3">
            <div className="flex items-center justify-between border-b border-white/10 pb-2">
              <span className="text-xs font-black uppercase tracking-wider text-amber-400">
                On Air &amp; Up Next
              </span>
              <span className="text-[10px] font-bold text-slate-400">
                {activeIndex + 1} of {PLAYLIST.length}
              </span>
            </div>

            <div className="space-y-2 flex-1 max-h-[300px] overflow-y-auto pr-1">
              {PLAYLIST.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => selectChannel(idx)}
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

        <div className="mt-4 bg-[#065F46] border border-emerald-400/30 rounded-lg px-3 py-2 flex items-center gap-3 overflow-hidden">
          <span className="bg-amber-400 text-slate-950 text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded shrink-0">
            DESK WIRE
          </span>
          <div className="text-xs font-bold text-white truncate">
            SAINT DAVEY EDITORIAL LIVE • MCG DAY 2 STUMPS: NZ 3/109 TRAIL AUSTRALIA 228 BY 119 • DOUMBÉ KO6 JAKE PAUL IN DUBAI • RUN YOUR MULTI ON MACK AUDIT ⚡
          </div>
        </div>
      </div>
    </section>
  );
}
