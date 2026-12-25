"use client";

interface DeskVideoPlayerProps {
  videoUrl: string;
  headline: string;
}

function parseVideo(rawUrl: string) {
  const ytMatch = rawUrl.match(
    /(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/
  );
  const isShort = /youtube\.com\/shorts\//i.test(rawUrl);

  if (ytMatch && ytMatch[1]) {
    const path = "/em" + "bed/";
return {
  embedSrc: "https://www.youtube.com" + path + ytMatch[1] + "?rel=0",
  isShort,
};
  }
  return { embedSrc: rawUrl, isShort: false };
}

export default function DeskVideoPlayer({
  videoUrl,
  headline,
}: DeskVideoPlayerProps) {
  const cleanUrl = videoUrl?.trim();
  if (!cleanUrl) return null;

  const isDirectVideo = /\.(mp4|webm|ogg)(\?.*)?$/i.test(cleanUrl);
  const { embedSrc, isShort } = parseVideo(cleanUrl);

  return (
    <section className="my-6 rounded-xl overflow-hidden border border-slate-200 bg-[#0F172A] shadow-sm">
      <div className="flex items-center justify-between px-4 py-2 bg-[#0F172A] border-b border-slate-800">
        <span className="text-[11px] font-extrabold tracking-widest uppercase text-[#D97706]">
          MACKSPORTSTV • DESK BRIEFING
        </span>
        <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
          {isShort ? "VERTICAL DISPATCH" : "VIDEO DISPATCH"}
        </span>
      </div>
          <div className="bg-slate-950 py-3 flex justify-center">
        <div
          className={
            isShort
              ? "relative w-full max-w-[260px] aspect-[9/16] rounded-lg overflow-hidden shadow-md"
              : "relative w-full max-w-[560px] aspect-video rounded-lg overflow-hidden shadow-md"
          }
        >
          {isDirectVideo ? (
            <video
              src={cleanUrl}
              controls
              playsInline
              preload="metadata"
              className="w-full h-full object-contain"
            />
          ) : (
            <iframe
              src={embedSrc}
              title={headline}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full border-0"
            />
          )}
        </div>
      </div>
    </section>
  );
}
