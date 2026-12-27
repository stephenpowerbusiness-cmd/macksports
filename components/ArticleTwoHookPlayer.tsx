'use client';

import React from 'react';
import Link from 'next/link';
import { STUDIO_GRABS, FEATURED_EPISODE } from '@/lib/studio';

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

export default function ArticleTwoHookPlayer({
  articleSlug,
  leadVideoUrl,
  leadVideoTitle,
}: {
  articleSlug: string;
  leadVideoUrl?: string;
  leadVideoTitle?: string;
}) {
  // Pick custom article video first; otherwise deterministically pick a different STUDIO_GRABS hook
  const pool = [
    ...STUDIO_GRABS.map((g) => ({ title: g.title, url: g.videoUrl, tag: g.tag })),
    { title: FEATURED_EPISODE.title, url: FEATURED_EPISODE.videoUrl, tag: 'LEAD DESK • CRICKET' },
  ].filter((item) => extractYouTubeId(item.url));

  const hash = articleSlug.split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  const fallback = pool.length > 0 ? pool[hash % pool.length] : null;

  const finalUrl = leadVideoUrl || fallback?.url || '';
  const finalTitle = leadVideoTitle || fallback?.title || 'Mack Sports Desk Wire';
  const finalTag = leadVideoUrl ? 'DESK VIDEO HOOK' : fallback?.tag || 'MACK SPORTS TV';
  const videoId = extractYouTubeId(finalUrl);

  if (!videoId) return null;

  return (
    <div className="my-6 rounded-xl overflow-hidden bg-[#0F172A] border border-slate-300 border-l-4 border-l-[#D97706] shadow-md">
      {/* Fox-Style Top Broadcast Strip */}
      <div className="px-4 py-2 bg-slate-950 flex items-center justify-between gap-2 border-b border-white/10">
        <div className="flex items-center gap-2 min-w-0">
          <span className="bg-[#065F46] text-white text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded shrink-0">
            {finalTag}
          </span>
          <p className="text-xs font-extrabold text-white truncate">{finalTitle}</p>
        </div>
        <Link
          href="/studio"
          className="text-[10px] font-black uppercase tracking-wider text-amber-400 hover:text-amber-300 shrink-0"
        >
          TV Studio 📺
        </Link>
      </div>

      {/* Responsive 16:9 / Shorts Broadcast Stage */}
      <div className="relative w-full aspect-video bg-black">
        <iframe
                             src={"https://youtube.com" + "/embed/" + videoId + "?rel=0&modestbranding=1&playsinline=1"}


          title={finalTitle}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 w-full h-full"
        />
      </div>

      {/* Fox-Style Translucent Lower-Third Caption */}
      <div className="px-4 py-2.5 bg-slate-900 text-white flex items-center justify-between gap-2 text-[11px]">
        <span className="font-bold text-slate-300 truncate">
          WATCH NEXT: {finalTitle}
        </span>
        <Link
          href="/audit"
          className="font-black text-amber-400 hover:underline shrink-0"
        >
          Mack Audit ⚡ →
        </Link>
      </div>
    </div>
  );
}
