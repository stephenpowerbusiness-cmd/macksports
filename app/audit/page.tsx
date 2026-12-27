'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import MultiTaxAuditor from '@/components/MultiTaxAuditor';
import LiveEdgeKelly, { KellyPreset } from '@/components/LiveEdgeKelly';
import { DAILY_AUDITS } from '@/lib/audits';


type RoosterScenario = {
  id: string;
  label: string;
  badge: string;
  deltaA: number;
  tag: 'BACK SHORTY' | 'FADE SHORTY' | 'VALUE OVERLAY' | 'NO-BET / BASELINE';
};

const ROOSTER_SCENARIOS: RoosterScenario[] = [
  {
    id: 'none',
    label: 'Baseline Market (No Shift)',
    badge: '0.0%',
    deltaA: 0,
    tag: 'NO-BET / BASELINE',
  },
  {
    id: 'clock-shorty',
    label: '⏱️ Clock-Verified Shorty (Back A)',
    badge: '+6.5% A',
    deltaA: 6.5,
    tag: 'BACK SHORTY',
  },
  {
    id: 'false-shorty',
    label: '🛑 False Shorty Trap (Fade A / Value B)',
    badge: '-8.5% A',
    deltaA: -8.5,
    tag: 'FADE SHORTY',
  },
  {
    id: 'track-overlay',
    label: '🎯 Track / Tempo Overlay (Back B)',
    badge: '+6.0% B',
    deltaA: -6.0,
    tag: 'VALUE OVERLAY',
  },
];

export default function MackAuditPage() {
  const [oddsA, setOddsA] = useState<string>('1.45');
  const [oddsB, setOddsB] = useState<string>('2.85');
  const [oddsDraw, setOddsDraw] = useState<string>('');
  const [activeLabel, setActiveLabel] = useState<string>('Shorty vs. Overlay Check');
  const [scenarioId, setScenarioId] = useState<string>('none');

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

  const activeScenario =
    ROOSTER_SCENARIOS.find((s) => s.id === scenarioId) || ROOSTER_SCENARIOS[0];

  const nonDrawPool = Math.max(0, 100 - fairD);
  const rawAdjA =
    fairA > 0
      ? Math.min(Math.max(fairA + activeScenario.deltaA, 2), Math.max(nonDrawPool - 2, 2))
      : 0;
  const adjA = fairA > 0 ? rawAdjA : 0;
  const adjB = fairB > 0 ? Math.max(0, nonDrawPool - adjA) : 0;

  const targetOddsA = adjA > 0 ? (100 / adjA).toFixed(2) : '—';
  const targetOddsB = adjB > 0 ? (100 / adjB).toFixed(2) : '—';

  const edgeVerdict =
    valA <= 1 || valB <= 1
      ? 'Enter valid decimal odds above to run the Velocity Rooster read.'
      : activeScenario.id === 'none'
      ? `Fair break-even prices sit at ${targetOddsA} (A) and ${targetOddsB} (B). If the margin is over 7.5% and the clock is messy, leave it alone.`
      : activeScenario.deltaA < 0
      ? `${activeScenario.tag}: Selection A is a false price. Selection B true win share rises to ${adjB.toFixed(1)}% (fair ${targetOddsB} vs. bookie ${valB.toFixed(2)}).`
      : `${activeScenario.tag}: Clock splits back Selection A at ${adjA.toFixed(1)}% true share (fair ${targetOddsA} vs. bookie ${valA.toFixed(2)}).`;

  const verdict =
    overround <= 0
      ? { label: 'Enter Valid Decimal Odds (> 1.00)', badge: 'bg-slate-200 text-slate-700' }
      : overround <= 4.5
      ? { label: 'SHARP MARKET (Fair Price)', badge: 'bg-emerald-100 text-emerald-900 border border-emerald-300' }
      : overround <= 7.5
      ? { label: 'STANDARD BOOKIE JUICE', badge: 'bg-amber-100 text-amber-900 border border-amber-300' }
      : { label: 'HEAVY OVERROUND — LEAVE IT ALONE', badge: 'bg-red-100 text-red-900 border border-red-300' };

  const [kellyPreset, setKellyPreset] = useState<KellyPreset | null>(null);

   const loadPreset = (title: string, a: string, b: string, selectionName?: string) => {
    setActiveLabel(title);
    setOddsA(a);
    setOddsB(b);
    setOddsDraw('');
    setScenarioId('none');

    // De-vigged true win % for Selection A + 2.5% Desk Edge boost so punters see an actionable Kelly readout
    const decA = parseFloat(a);
    const decB = parseFloat(b);
    let modelProb = '52.0';
    if (decA > 1 && decB > 1) {
      const impA = 1 / decA;
      const impB = 1 / decB;
      const deVigged = (impA / (impA + impB)) * 100;
      modelProb = Math.min(95, deVigged + 2.5).toFixed(1);
    }

    setKellyPreset({
      label: selectionName ? `${title} — ${selectionName}` : title,
      odds: a,
      winProb: modelProb,
      triggerId: Date.now(),
    });

    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <header className="bg-slate-900 text-white border-b-4 border-amber-500">
        
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
         
          <div className="flex items-center gap-3">
            <span className="bg-amber-500 text-slate-950 font-black text-xs px-2.5 py-1 rounded uppercase tracking-wider">
              Velocity Rooster ⚡
            </span>
            <span className="text-sm font-bold text-slate-300 hidden sm:inline">
              Shorty Trap &amp; Value Overlay Watchdog
            </span>
          </div>
          <Link href="/" className="text-xs font-bold text-amber-400 hover:underline">
            ← Mack Sports Desk
          </Link>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-8 space-y-8">
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h1 className="text-2xl font-black text-slate-900">
              Overround &amp; Velocity Rooster Analyser
            </h1>
            <span className="text-xs font-bold bg-amber-100 text-amber-900 px-2.5 py-1 rounded">
              Active: {activeLabel}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-5">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                Selection A (Shorty / Fav)
              </label>
              <input
                type="number"
                step="0.01"
                value={oddsA}
                onChange={(e) => setOddsA(e.target.value)}
                className="w-full border border-slate-300 rounded-lg px-3 py-2.5 font-bold"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                Selection B (Overlay / Value)
              </label>
              <input
                type="number"
                step="0.01"
                value={oddsB}
                onChange={(e) => setOddsB(e.target.value)}
                className="w-full border border-slate-300 rounded-lg px-3 py-2.5 font-bold"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                Draw / 3rd (Optional)
              </label>
              <input
                type="number"
                step="0.01"
                placeholder="2-way blank"
                value={oddsDraw}
                onChange={(e) => setOddsDraw(e.target.value)}
                className="w-full border border-slate-300 rounded-lg px-3 py-2.5 font-bold"
              />
            </div>
          </div>

          <div className="mt-6 pt-5 border-t border-slate-100">
            <div className="flex items-center justify-between mb-2.5">
              <span className="text-xs font-black uppercase tracking-wider text-slate-800">
                🐓 Velocity Rooster — Sectional &amp; Shorty Read
              </span>
              <span className="text-[11px] font-bold text-slate-500">
                Tap angle to shift true probability
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
              {ROOSTER_SCENARIOS.map((sc) => {
                const isSelected = sc.id === scenarioId;
                return (
                  <button
                    key={sc.id}
                    type="button"
                    onClick={() => setScenarioId(sc.id)}
                    className={`text-left p-2.5 rounded-lg border text-xs transition ${
                      isSelected
                        ? 'bg-slate-900 text-white border-amber-500 ring-2 ring-amber-400/40 font-bold'
                        : 'bg-slate-50 hover:bg-slate-100 text-slate-800 border-slate-200 font-semibold'
                    }`}
                  >
                    <div className="truncate">{sc.label}</div>
                    <span
                      className={`inline-block mt-1 text-[10px] font-black px-1.5 py-0.5 rounded ${
                        isSelected ? 'bg-amber-500 text-slate-950' : 'bg-slate-200 text-slate-700'
                      }`}
                    >
                      {sc.badge}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
          <div className="mt-5 bg-slate-900 text-white rounded-xl p-5 border-l-4 border-amber-500 space-y-4">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <span className="text-xs uppercase tracking-wider text-slate-400 font-bold">
                  Bookmaker Margin
                </span>
                <div className="text-3xl font-black text-amber-400">
                  {overround > 0 ? `${overround.toFixed(2)}%` : '0.00%'}
                </div>
                <span className={`inline-block mt-2 text-xs font-extrabold px-2.5 py-1 rounded ${verdict.badge}`}>
                  {verdict.label}
                </span>
              </div>

              <div className="grid grid-cols-3 gap-4 text-center bg-slate-800/80 p-3.5 rounded-lg">
                <div>
                  <div className="text-[11px] text-slate-400 font-bold">ROOSTER A</div>
                  <div className="text-lg font-black text-emerald-400">{adjA.toFixed(1)}%</div>
                  <div className="text-[10px] text-slate-400">Fair: {targetOddsA}</div>
                </div>
                <div>
                  <div className="text-[11px] text-slate-400 font-bold">ROOSTER B</div>
                  <div className="text-lg font-black text-amber-400">{adjB.toFixed(1)}%</div>
                  <div className="text-[10px] text-slate-400">Fair: {targetOddsB}</div>
                </div>
                <div>
                  <div className="text-[11px] text-slate-400 font-bold">DRAW</div>
                  <div className="text-lg font-black text-slate-300">
                    {fairD > 0 ? `${fairD.toFixed(1)}%` : '—'}
                  </div>
                  <div className="text-[10px] text-slate-400">
                    {fairD > 0 ? `Fair: ${(100 / fairD).toFixed(2)}` : '2-Way'}
                  </div>
                </div>
              </div>
            </div>

            {adjA > 0 && adjB > 0 && (
              <div className="space-y-2">
                <div className="w-full h-3 bg-slate-800 rounded-full overflow-hidden flex">
                  <div
                    className="bg-emerald-500 h-full transition-all duration-300"
                    style={{ width: `${adjA}%` }}
                  />
                  {fairD > 0 && (
                    <div
                      className="bg-slate-500 h-full transition-all duration-300"
                      style={{ width: `${fairD}%` }}
                    />
                  )}
                  <div
                    className="bg-amber-500 h-full transition-all duration-300"
                    style={{ width: `${adjB}%` }}
                  />
                </div>
                <p className="text-xs font-semibold text-slate-200">{edgeVerdict}</p>
              </div>
            )}
          </div>
        </div>

                        <LiveEdgeKelly preset={kellyPreset} />


        <MultiTaxAuditor />


        <section className="space-y-4">
          <h2 className="text-lg font-black text-slate-900">
            Daily Desk Audits &amp; Flashscore Blind Spots
          </h2>


          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {DAILY_AUDITS.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold uppercase text-slate-500">
                      {item.sport} • {item.event}
                    </span>
                    <span className="text-[11px] font-black bg-amber-100 text-amber-900 px-2 py-0.5 rounded">
                      {item.verdictBadge}
                    </span>
                  </div>
                  <h3 className="text-base font-black text-slate-900">{item.matchup}</h3>
                                    <ul className="space-y-1 text-xs text-slate-600 list-disc pl-4">
                    {item.angles.map((angle, i) => (
                      <li key={i}>{angle}</li>
                    ))}
                  </ul>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-slate-700">
                    {item.selectionA.name} ({item.selectionA.odds}) vs. {item.selectionB.name} (
                    {item.selectionB.odds}) • {item.overroundTag}
                  </span>
                  <button
                    type="button"
                    onClick={() => loadPreset(item.matchup, item.selectionA.odds, item.selectionB.odds)}
                    className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs px-3.5 py-2 rounded-lg transition shrink-0"
                  >
                    Load Into Calculator ⚡
                  </button>

                  
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}



                 