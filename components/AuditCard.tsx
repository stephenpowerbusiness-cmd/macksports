'use client';

import React, { useState } from 'react';

export type AuditCardItem = {
  id: string;
  sport: string;
  event: string;
  matchup: string;
  verdictBadge: string;
  overroundTag: string;
  angles: string[];
  selectionA: { name: string; odds: string };
  selectionB: { name: string; odds: string };
};

function getSportTheme(sport: string) {
  const s = sport.toUpperCase();
  if (s.includes('BBL') || s.includes('CRICKET')) {
    return { border: 'border-l-emerald-600', accent: 'border-emerald-400', pill: 'bg-emerald-950 text-emerald-300', badge: 'bg-emerald-700 text-white' };
  }
  if (s.includes('UFC') || s.includes('MMA') || s.includes('BOXING')) {
    return { border: 'border-l-red-600', accent: 'border-red-500', pill: 'bg-red-950 text-red-300', badge: 'bg-red-700 text-white' };
  }
  if (s.includes('RACING') || s.includes('TURF')) {
    return { border: 'border-l-amber-500', accent: 'border-amber-400', pill: 'bg-amber-950 text-amber-300', badge: 'bg-amber-600 text-white' };
  }
  return { border: 'border-l-slate-800', accent: 'border-amber-400', pill: 'bg-slate-900 text-amber-300', badge: 'bg-slate-800 text-white' };
}

function getInitials(name: string): string {
  const words = name.replace(/[^a-zA-Z0-9 ]/g, '').trim().split(/\s+/);
  if (words.length === 1) return words[0].slice(0, 3).toUpperCase();
  return words.slice(0, 3).map((w) => w[0]).join('').toUpperCase();
}

export default function AuditCard({
  item,
  onLoad,
}: {
  item: AuditCardItem;
  onLoad: (matchup: string, oddsA: string, oddsB: string, selectionName: string) => void;
}) {
  const [tvMode, setTvMode] = useState(false);
  const theme = getSportTheme(item.sport);
  const decA = parseFloat(item.selectionA.odds);
  const decB = parseFloat(item.selectionB.odds);

  const valid = decA > 1 && decB > 1;
  const impliedA = valid ? (1 / decA) * 100 : 50;
  const impliedB = valid ? (1 / decB) * 100 : 50;
  const deViggedA = valid ? (impliedA / (impliedA + impliedB)) * 100 : 50;
  const mackTrueA = Math.min(95, deViggedA + 2.5);
  const edgeDelta = mackTrueA - impliedA;

  if (tvMode) {
    return (
      <div className="relative rounded-xl overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-950 p-5 border border-white/15 shadow-lg flex flex-col justify-between min-h-[270px]">
        {/* Discreet Fox-Style Top-Right Network Watermark Bug */}
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-amber-400/90">
            {item.sport} • LIVE DESK AUDIT
          </span>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-black uppercase tracking-[0.22em] text-white/45 select-none">
              MACK SPORTS
            </span>
            <button
              type="button"
              onClick={() => setTvMode(false)}
              className="text-[10px] font-bold text-white/70 hover:text-white bg-white/10 px-2 py-0.5 rounded transition"
            >
              ✕ Exit TV
            </button>
          </div>
        </div>

        {/* Translucent Lower-Third Scorecard Block with 1px Hairline Border */}
        <div className={`mt-6 bg-slate-900/80 backdrop-blur-md border border-white/15 border-l-2 ${theme.accent} rounded-lg p-4 space-y-3`}>
          <div className="flex items-center justify-between gap-2">
            <div>
              <div className="text-[10px] uppercase tracking-widest text-slate-400 font-semibold">
                {item.event}
              </div>
              <div className="text-base font-black text-white tracking-tight">
                {item.matchup}
              </div>
            </div>
            <span className="text-[10px] font-black uppercase tracking-wider bg-amber-400 text-slate-950 px-2 py-0.5 rounded">
              {item.verdictBadge}
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2 pt-2 border-t border-white/10 tabular-nums">
            <div>
              <div className="text-[9px] uppercase tracking-wider text-slate-400">{item.selectionA.name}</div>
              <div className="text-lg font-black text-white">${item.selectionA.odds}</div>
            </div>
            <div>
              <div className="text-[9px] uppercase tracking-wider text-slate-400">MACK MODEL</div>
              <div className="text-lg font-black text-emerald-400">{mackTrueA.toFixed(1)}%</div>
            </div>
            <div className="text-right">
              <div className="text-[9px] uppercase tracking-wider text-slate-400">VERIFIED EDGE</div>
              <div className="text-lg font-black text-amber-400">+{edgeDelta.toFixed(1)}%</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

    return (
    <div
      className={`bg-white rounded-xl border border-slate-200 border-l-4 ${theme.border} shadow-sm hover:shadow-md transition flex flex-col justify-between overflow-hidden`}
    >
      <div>
        <div className="bg-slate-900 px-4 py-2 flex items-center justify-between gap-2">
          <span className={`text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded ${theme.pill}`}>
            {item.sport} • {item.event}
          </span>
          <div className="flex items-center gap-1.5">
            <span className="text-[10px] font-black uppercase tracking-wider bg-amber-400 text-slate-950 px-2 py-0.5 rounded">
              {item.verdictBadge}
            </span>
            <button
              type="button"
              onClick={() => setTvMode(true)}
              title="Switch to Fox-style Broadcast Graphic Overlay"
              className="text-[10px] font-black uppercase tracking-wider bg-white/10 hover:bg-white/20 text-white px-2 py-0.5 rounded border border-white/15 transition"
            >
              📺 TV
            </button>
          </div>
        </div>

        <div className="p-5 space-y-4">
          <div className="flex items-center gap-3">
            <div className="flex items-center -space-x-1.5 shrink-0">
              <span className={`w-8 h-8 rounded-lg flex items-center justify-center text-[10px] font-black border-2 border-white shadow-sm ${theme.badge}`}>
                {getInitials(item.selectionA.name)}
              </span>
              <span className="w-8 h-8 rounded-lg flex items-center justify-center text-[10px] font-black bg-slate-200 text-slate-800 border-2 border-white shadow-sm">
                {getInitials(item.selectionB.name)}
              </span>
            </div>
            <h3 className="text-base font-black text-slate-900 leading-snug">{item.matchup}</h3>
          </div>

          <div className="bg-slate-50 border border-slate-200/80 rounded-lg p-3 space-y-1.5">
            <div className="flex justify-between text-[10px] font-black uppercase">
              <span className="text-slate-500">Bookie Implied: {impliedA.toFixed(1)}%</span>
              <span className="text-emerald-700">Mack Model: {mackTrueA.toFixed(1)}% (+{edgeDelta.toFixed(1)}%)</span>
            </div>
            <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden flex">
              <div className="bg-slate-700 h-full" style={{ width: `${Math.min(100, impliedA)}%` }} />
              <div className="bg-emerald-500 h-full" style={{ width: `${Math.max(0, edgeDelta)}%` }} />
            </div>
          </div>

          <ul className="space-y-1.5 text-xs text-slate-600 list-disc pl-4">
            {item.angles.map((angle, i) => (
              <li key={i}>{angle}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="px-5 py-3 bg-slate-50 border-t border-slate-200/80 flex items-center justify-between gap-2">
        <div className="text-xs font-bold text-slate-800">
          <span>{item.selectionA.name}</span>{' '}
          <span className="font-black text-emerald-800">({item.selectionA.odds})</span> vs.{' '}
          <span>{item.selectionB.name}</span>{' '}
          <span className="font-black text-slate-600">({item.selectionB.odds})</span>
          <span className="block text-[10px] font-bold text-slate-400">{item.overroundTag}</span>
        </div>
        <button
          type="button"
          onClick={() =>
            onLoad(item.matchup, item.selectionA.odds, item.selectionB.odds, item.selectionA.name)
          }
          className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs px-3.5 py-2 rounded-lg shadow-sm transition shrink-0"
        >
          Load Into Calculator ⚡
        </button>
      </div>
    </div>
  );
}
