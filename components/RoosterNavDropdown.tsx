'use client';

import React, { useState } from 'react';
import Link from 'next/link';

const ROOSTER_LINKS = [
  {
    href: '/audit',
    title: '🐓 Velocity Rooster Analyser',
    desc: 'Test shorty traps, sectional shifts & true win share',
  },
  {
    href: '/audit#daily-audits',
    title: '🎯 Shorty vs. Overlay Slate',
    desc: 'Clock-verified shorties, false fav fades & value picks',
  },
  {
    href: '/audit#no-bet-discipline',
    title: '🛑 No-Bet & Taxed Market Rules',
    desc: 'How the Rooster protects bankroll on messy cards',
  },
];

export default function RoosterNavDropdown() {
  const [open, setOpen] = useState(false);

  return (
    <div
      className="relative inline-block text-left"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="inline-flex items-center gap-1.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs px-3.5 py-1.5 rounded-lg uppercase tracking-wider shadow-sm transition"
      >
        <span>🐓 Velocity Rooster</span>
        <span className="text-[10px]">{open ? '▲' : '▼'}</span>
      </button>

      {open && (
        <div className="absolute right-0 mt-1.5 w-72 bg-white rounded-xl shadow-xl border border-slate-200 py-2 z-50 text-slate-900">
          <div className="px-3.5 py-1.5 border-b border-slate-100 flex items-center justify-between">
            <span className="text-[10px] font-black uppercase tracking-wider text-emerald-800">
              Velocity Rooster Desk
            </span>
            <span className="text-[9px] font-black uppercase bg-amber-100 text-amber-900 px-1.5 py-0.5 rounded">
              Free Preview
            </span>
          </div>
          <div className="divide-y divide-slate-100">
            {ROOSTER_LINKS.map((item) => (
              <Link
                key={item.title}
                href={item.href}
                onClick={() => setOpen(false)}
                className="block px-3.5 py-2.5 hover:bg-slate-50 transition"
              >
                <div className="text-xs font-black text-slate-900">{item.title}</div>
                <div className="text-[11px] text-slate-600 mt-0.5">{item.desc}</div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
