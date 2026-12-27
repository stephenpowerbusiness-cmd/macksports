'use client';

import React, { useState, useEffect } from 'react';

type OddsFormat = 'DECIMAL' | 'AMERICAN';

export type KellyPreset = {
  label: string;
  odds: string;
  winProb: string;
  triggerId: number;
};

function toDecimal(raw: string, format: OddsFormat): number {
  const num = parseFloat(raw);
  if (isNaN(num)) return 0;
  if (format === 'DECIMAL') return num > 1 ? num : 0;
  if (num >= 100) return 1 + num / 100;
  if (num <= -100) return 1 + 100 / Math.abs(num);
  return 0;
}

export default function LiveEdgeKelly({ preset }: { preset?: KellyPreset | null }) {
  const [format, setFormat] = useState<OddsFormat>('DECIMAL');
  const [matchLabel, setMatchLabel] = useState<string>('Brisbane Lions vs. Carlton (H2H)');
  const [bookieOdds, setBookieOdds] = useState<string>('2.15');
  const [trueWinProb, setTrueWinProb] = useState<string>('52.0');
  const [bankroll, setBankroll] = useState<string>('2500');

  useEffect(() => {
    if (!preset) return;
    setFormat('DECIMAL');
    setMatchLabel(preset.label);
    setBookieOdds(preset.odds);
    setTrueWinProb(preset.winProb);
  }, [preset]);

  const loadSampleEdge = (label: string, odds: string, winProb: string) => {
    setFormat('DECIMAL');
    setMatchLabel(label);
    setBookieOdds(odds);
    setTrueWinProb(winProb);
  };

  const decOdds = toDecimal(bookieOdds, format);
  const probPct = parseFloat(trueWinProb);
  const bankrollNum = parseFloat(bankroll) || 0;

  const valid = decOdds > 1 && !isNaN(probPct) && probPct > 0 && probPct < 100;

  const impliedProbPct = valid ? (1 / decOdds) * 100 : 0;
  const trueProb = valid ? probPct / 100 : 0;
  const fairDecimalOdds = valid ? 1 / trueProb : 0;

  // Expected Value / Live Edge %
  const edgePct = valid ? (trueProb * decOdds - 1) * 100 : 0;

  // Full Kelly Fraction -> Quarter-Kelly Units (1u = 1% bankroll, capped at 2.0u)
  const fullKellyFraction = valid
    ? ((decOdds - 1) * trueProb - (1 - trueProb)) / (decOdds - 1)
    : 0;

  const rawQuarterKellyUnits = fullKellyFraction > 0 ? fullKellyFraction * 0.25 * 100 : 0;
  const recommendedUnits = valid && edgePct > 0 ? Math.min(2.0, rawQuarterKellyUnits) : 0;
  const recommendedStake = bankrollNum > 0 ? (recommendedUnits / 100) * bankrollNum : 0;

  const verdict = !valid
    ? {
        tier: 'ENTER VALID ODDS & MODEL %',
        sub: 'Awaiting bookie price and true win probability',
        badge: 'bg-slate-200 text-slate-700',
        border: 'border-slate-500',
      }
    : edgePct <= 0
    ? {
        tier: '0u NO BET — PASS',
        sub: 'Negative EV: Bookmaker price is below fair value',
        badge: 'bg-red-100 text-red-900 border border-red-300',
        border: 'border-red-500',
      }
    : edgePct < 4.0
    ? {
        tier: '1u STANDARD PLAY',
        sub: 'Positive thin edge: Controlled Quarter-Kelly sizing',
        badge: 'bg-amber-100 text-amber-900 border border-amber-300',
        border: 'border-amber-400',
      }
    : {
        tier: '2u MAX CONVICTION',
        sub: 'Verified market mispricing: Hard-capped at 2.0u',
        badge: 'bg-emerald-100 text-emerald-900 border border-emerald-300',
        border: 'border-emerald-500',
      };
   return (
    <section
      id="live-edge-kelly"
      className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 space-y-5 scroll-mt-6"
    >

 <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="text-[11px] font-black uppercase tracking-wider text-emerald-800">
            Velocity Rooster 🐓 • Live Edge &amp; Fractional Kelly Engine
          </span>
          <h2 className="text-xl font-black text-slate-900">
            Live Edge % &amp; Quarter-Kelly Unit Calculator
          </h2>
        </div>

        <div className="inline-flex rounded-lg bg-slate-100 p-1 border border-slate-200">
          <button
            type="button"
            onClick={() => setFormat('DECIMAL')}
            className={`px-2.5 py-1 rounded text-xs font-black transition ${
              format === 'DECIMAL' ? 'bg-slate-900 text-amber-400' : 'text-slate-600'
            }`}
          >
            🇦🇺 Decimal
          </button>
          <button
            type="button"
            onClick={() => setFormat('AMERICAN')}
            className={`px-2.5 py-1 rounded text-xs font-black transition ${
              format === 'AMERICAN' ? 'bg-slate-900 text-amber-400' : 'text-slate-600'
            }`}
          >
            🇺🇸 American
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
        <div className="md:col-span-5">
          <label className="block text-[10px] font-black uppercase text-slate-500 mb-1">
            Market / Selection
          </label>
          <input
            type="text"
            value={matchLabel}
            onChange={(e) => setMatchLabel(e.target.value)}
            className="w-full border border-slate-300 rounded-lg px-3 py-2 text-xs font-bold text-slate-900"
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-[10px] font-black uppercase text-slate-500 mb-1">
            Bookie Price
          </label>
          <input
            type="number"
            step={format === 'DECIMAL' ? '0.01' : '1'}
            value={bookieOdds}
            onChange={(e) => setBookieOdds(e.target.value)}
            className="w-full border border-amber-400 bg-amber-50/40 rounded-lg px-3 py-2 text-xs font-black text-slate-900"
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-[10px] font-black uppercase text-slate-500 mb-1">
            True Win %
          </label>
          <input
            type="number"
            step="0.1"
            value={trueWinProb}
            onChange={(e) => setTrueWinProb(e.target.value)}
            className="w-full border border-emerald-500 bg-emerald-50/40 rounded-lg px-3 py-2 text-xs font-black text-slate-900"
          />
        </div>

        <div className="md:col-span-3">
          <label className="block text-[10px] font-black uppercase text-slate-500 mb-1">
            Bankroll ($) — 1u = 1%
          </label>
          <input
            type="number"
            value={bankroll}
            onChange={(e) => setBankroll(e.target.value)}
            className="w-full border border-slate-300 rounded-lg px-3 py-2 text-xs font-black text-slate-900"
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <span className="text-[10px] font-black uppercase text-slate-400">Quick Desk Tests:</span>
        <button
          type="button"
          onClick={() => loadSampleEdge('Bookie Trap Favorite', '1.75', '54.0')}
          className="text-[11px] font-bold bg-slate-100 hover:bg-slate-200 text-slate-700 px-2.5 py-1 rounded border border-slate-300 transition"
        >
          0u Trap (-EV)
        </button>
        <button
          type="button"
          onClick={() => loadSampleEdge('AFL Line Value', '1.95', '53.0')}
          className="text-[11px] font-bold bg-slate-100 hover:bg-slate-200 text-slate-700 px-2.5 py-1 rounded border border-slate-300 transition"
        >
          1u Standard (+3.4%)
        </button>
        <button
          type="button"
          onClick={() => loadSampleEdge('UFC Underdog Misprice', '2.50', '44.5')}
          className="text-[11px] font-bold bg-slate-100 hover:bg-slate-200 text-slate-700 px-2.5 py-1 rounded border border-slate-300 transition"
        >
          2u Max Conviction (+11.3%)
        </button>
      </div>

      <div className={`bg-slate-900 text-white rounded-xl p-5 border-l-4 ${verdict.border}`}>
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <span className="text-xs uppercase tracking-wider text-slate-400 font-bold">
              Verified Edge &amp; Staking Verdict
            </span>
            <div className="text-3xl font-black text-amber-400">
              {valid ? `${edgePct >= 0 ? '+' : ''}${edgePct.toFixed(2)}% EV` : '0.00% EV'}
            </div>
            <span className={`inline-block mt-2 text-xs font-extrabold px-2.5 py-1 rounded ${verdict.badge}`}>
              {verdict.tier}
            </span>
            <p className="text-[11px] text-slate-400 mt-1">{verdict.sub}</p>
          </div>

          <div className="grid grid-cols-3 gap-3 text-center bg-slate-800/80 p-3.5 rounded-lg">
            <div>
              <div className="text-[10px] text-slate-400 font-bold">FAIR ODDS</div>
              <div className="text-base font-black text-white">
                {valid ? fairDecimalOdds.toFixed(2) : '—'}
              </div>
              <div className="text-[10px] text-slate-400">
                {valid ? `Implied ${impliedProbPct.toFixed(1)}%` : '—'}
              </div>
            </div>
            <div>
              <div className="text-[10px] text-slate-400 font-bold">KELLY UNITS</div>
              <div className="text-base font-black text-emerald-400">
                {valid ? `${recommendedUnits.toFixed(2)}u` : '0.00u'}
              </div>
              <div className="text-[10px] text-slate-400">¼ Kelly (Max 2u)</div>
            </div>
            <div>
              <div className="text-[10px] text-slate-400 font-bold">BET SIZE</div>
              <div className="text-base font-black text-amber-400">
                {valid ? `$${recommendedStake.toFixed(0)}` : '$0'}
              </div>
              <div className="text-[10px] text-slate-400">Of ${bankrollNum.toFixed(0)}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
