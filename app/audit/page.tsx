'use client';

import React, { useState } from 'react';
import Link from 'next/link';

export default function MackAuditPage() {
  const [oddsA, setOddsA] = useState<string>('1.90');
  const [oddsB, setOddsB] = useState<string>('1.95');
  const [oddsDraw, setOddsDraw] = useState<string>('');

  const valA = parseFloat(oddsA) || 0;
  const valB = parseFloat(oddsB) || 0;
  const valD = parseFloat(oddsDraw) || 0;

  const impA = valA > 1 ? (1 / valA) * 100 : 0;
  const impB = valB > 1 ? (1 / valB) * 100 : 0;
  const impD = valD > 1 ? (1 / valD) * 100 : 0;

  const totalImplied = impA + impB + impD;
  const overround = totalImplied > 0 ? totalImplied - 100 : 0;

  const fairA = totalImplied > 0 ? (impA / totalImplied) * 100 : 0;
  const fairB = totalImplied > 0 ? (impB / totalImplied) * 100 : 0;
  const fairD = totalImplied > 0 ? (impD / totalImplied) * 100 : 0;

  const verdict =
    overround <= 0
      ? { label: 'Enter Valid Decimal Odds (> 1.00)', badge: 'bg-slate-200 text-slate-700' }
      : overround <= 4.5
      ? { label: 'SHARP MARKET (Fair Price)', badge: 'bg-emerald-100 text-emerald-900 border border-emerald-300' }
      : overround <= 7.5
      ? { label: 'STANDARD BOOKIE JUICE', badge: 'bg-amber-100 text-amber-900 border border-amber-300' }
      : { label: 'HEAVY OVERROUND ALERT (Taxed Line)', badge: 'bg-red-100 text-red-900 border border-red-300' };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <header className="bg-slate-900 text-white border-b-4 border-amber-500">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="bg-amber-500 text-slate-950 font-black text-xs px-2.5 py-1 rounded uppercase tracking-wider">
              Mack Audit
            </span>
            <span className="text-sm font-bold text-slate-300 hidden sm:inline">
              Market Sanity &amp; Overround Watchdog
            </span>
          </div>
          <Link href="/" className="text-xs font-bold text-amber-400 hover:underline">
            ← Mack Sports Desk
          </Link>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-8 space-y-6">
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
          <h1 className="text-2xl font-black text-slate-900">
            Audit Any Sports Market Before You Touch It
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Strip out hidden bookmaker margins and reveal true implied win probabilities across NRL, Cricket, Combat, and NFL.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                Selection A (Decimal Odds)
              </label>
              <input
                type="number"
                step="0.01"
                value={oddsA}
                onChange={(e) => setOddsA(e.target.value)}
                className="w-full border border-slate-300 rounded-lg px-3 py-2.5 font-bold text-slate-900"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                Selection B (Decimal Odds)
              </label>
              <input
                type="number"
                step="0.01"
                value={oddsB}
                onChange={(e) => setOddsB(e.target.value)}
                className="w-full border border-slate-300 rounded-lg px-3 py-2.5 font-bold text-slate-900"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                Draw / 3rd Outcome (Optional)
              </label>
              <input
                type="number"
                step="0.01"
                placeholder="Blank for 2-way"
                value={oddsDraw}
                onChange={(e) => setOddsDraw(e.target.value)}
                className="w-full border border-slate-300 rounded-lg px-3 py-2.5 font-bold text-slate-900"
              />
            </div>
          </div>

          <div className="mt-6 bg-slate-900 text-white rounded-xl p-5 border-l-4 border-amber-500 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <span className="text-xs uppercase tracking-wider text-slate-400 font-bold">
                Bookmaker Overround (Margin)
              </span>
              <div className="text-3xl font-black text-amber-400 mt-0.5">
                {overround > 0 ? `${overround.toFixed(2)}%` : '0.00%'}
              </div>
              <span className={`inline-block mt-2 text-xs font-extrabold px-2.5 py-1 rounded ${verdict.badge}`}>
                {verdict.label}
              </span>
            </div>

            <div className="grid grid-cols-3 gap-4 text-center bg-slate-800/80 p-3.5 rounded-lg">
              <div>
                <div className="text-[11px] text-slate-400 font-bold">TRUE PROB A</div>
                <div className="text-lg font-black text-emerald-400">{fairA.toFixed(1)}%</div>
              </div>
              <div>
                <div className="text-[11px] text-slate-400 font-bold">TRUE PROB B</div>
                <div className="text-lg font-black text-emerald-400">{fairB.toFixed(1)}%</div>
              </div>
              <div>
                <div className="text-[11px] text-slate-400 font-bold">TRUE DRAW</div>
                <div className="text-lg font-black text-slate-200">{fairD > 0 ? `${fairD.toFixed(1)}%` : '—'}</div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
