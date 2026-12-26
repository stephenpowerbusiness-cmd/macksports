'use client';

import React, { useState } from 'react';

type OddsMode = 'DECIMAL' | 'AMERICAN';

type MultiLeg = {
  id: number;
  label: string;
  odds: string;
};

function legToDecimal(raw: string, mode: OddsMode): number {
  const num = parseFloat(raw);
  if (isNaN(num)) return 0;
  if (mode === 'DECIMAL') return num > 1 ? num : 0;
  if (num >= 100) return 1 + num / 100;
  if (num <= -100) return 1 + 100 / Math.abs(num);
  return 0;
}

export default function MultiTaxAuditor() {
  const [mode, setMode] = useState<OddsMode>('DECIMAL');
  const [stake, setStake] = useState<string>('20');
  const [offeredMultiOdds, setOfferedMultiOdds] = useState<string>('26.00');
  const [legs, setLegs] = useState<MultiLeg[]>([
    { id: 1, label: 'Leg 1 (e.g. Scorchers H2H)', odds: '1.55' },
    { id: 2, label: 'Leg 2 (e.g. 1st Innings Under 167.5)', odds: '1.83' },
    { id: 3, label: 'Leg 3 (e.g. Finn Allen 10+ Runs)', odds: '1.35' },
    { id: 4, label: 'Leg 4 (e.g. Jhye Richardson 2+ Wkts)', odds: '1.83' },
    { id: 5, label: 'Leg 5 (e.g. Mitch Marsh 15+ Runs & 1+ Six)', odds: '4.60' },
  ]);

  const updateLeg = (id: number, field: 'label' | 'odds', value: string) => {
    setLegs((prev) => prev.map((l) => (l.id === id ? { ...l, [field]: value } : l)));
  };

  const addLeg = () => {
    if (legs.length >= 8) return;
    setLegs((prev) => [
      ...prev,
      { id: Date.now(), label: `Leg ${prev.length + 1}`, odds: mode === 'DECIMAL' ? '1.91' : '-110' },
    ]);
  };

  const removeLeg = (id: number) => {
    if (legs.length <= 2) return;
    setLegs((prev) => prev.filter((l) => l.id !== id));
  };

  const validDecimals = legs.map((l) => legToDecimal(l.odds, mode)).filter((d) => d > 1);
  const allValid = validDecimals.length === legs.length;

  const trueMultiDecimal = allValid
    ? validDecimals.reduce((acc, val) => acc * val, 1)
    : 0;

  const bookieMultiDecimal = legToDecimal(offeredMultiOdds, mode);
  const stakeNum = parseFloat(stake) || 0;

  const truePayout = trueMultiDecimal > 1 ? stakeNum * trueMultiDecimal : 0;
  const bookiePayout = bookieMultiDecimal > 1 ? stakeNum * bookieMultiDecimal : 0;
  const payoutHaircut = truePayout > 0 && bookiePayout > 0 ? truePayout - bookiePayout : 0;

  const skimPercent =
    trueMultiDecimal > 1 && bookieMultiDecimal > 1
      ? ((trueMultiDecimal - bookieMultiDecimal) / trueMultiDecimal) * 100
      : 0;

  const multiVerdict =
    !allValid || bookieMultiDecimal <= 1
      ? { label: 'Enter Valid Leg Odds & Offered Multi Price', badge: 'bg-slate-200 text-slate-700' }
      : skimPercent <= 5
      ? { label: 'FAIR MULTI PRICE (Low Correlation Tax)', badge: 'bg-emerald-100 text-emerald-900 border border-emerald-300' }
      : skimPercent <= 14
      ? { label: 'MODERATE SGM CORRELATION DEDUCTION', badge: 'bg-amber-100 text-amber-900 border border-amber-300' }
      : { label: 'HEAVY SGM HAIRCUT — BOOKIE SKIMMING PAYOUT', badge: 'bg-red-100 text-red-900 border border-red-300' };

        return (
    <section className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="text-[11px] font-black uppercase tracking-wider text-emerald-800">
            GemCo Pilot • Same-Game Multi &amp; Parlay Watchdog
          </span>
          <h2 className="text-xl font-black text-slate-900">
            SGM &amp; Multi Correlation Tax Auditor
          </h2>
        </div>

        <div className="inline-flex rounded-lg bg-slate-100 p-1 border border-slate-200">
          <button
            type="button"
            onClick={() => setMode('DECIMAL')}
            className={`px-2.5 py-1 rounded text-xs font-black transition ${
              mode === 'DECIMAL' ? 'bg-slate-900 text-amber-400' : 'text-slate-600'
            }`}
          >
            🇦🇺 Decimal
          </button>
          <button
            type="button"
            onClick={() => setMode('AMERICAN')}
            className={`px-2.5 py-1 rounded text-xs font-black transition ${
              mode === 'AMERICAN' ? 'bg-slate-900 text-amber-400' : 'text-slate-600'
            }`}
          >
            🇺🇸 American
          </button>
        </div>
      </div>

      <div className="space-y-2.5">
        {legs.map((leg, index) => (
          <div key={leg.id} className="grid grid-cols-12 gap-2 items-center">
            <input
              type="text"
              value={leg.label}
              onChange={(e) => updateLeg(leg.id, 'label', e.target.value)}
              placeholder={`Leg ${index + 1}`}
              className="col-span-7 sm:col-span-8 border border-slate-300 rounded-lg px-3 py-2 text-xs font-semibold"
            />
            <input
              type="number"
              step={mode === 'DECIMAL' ? '0.01' : '1'}
              value={leg.odds}
              onChange={(e) => updateLeg(leg.id, 'odds', e.target.value)}
              placeholder={mode === 'DECIMAL' ? '1.91' : '-110'}
              className="col-span-3 sm:col-span-3 border border-slate-300 rounded-lg px-3 py-2 text-xs font-black"
            />
            <button
              type="button"
              onClick={() => removeLeg(leg.id)}
              disabled={legs.length <= 2}
              className="col-span-2 sm:col-span-1 text-xs font-black text-slate-400 hover:text-red-600 disabled:opacity-30 py-2"
              title="Remove leg"
            >
              ✕
            </button>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
        <button
          type="button"
          onClick={addLeg}
          disabled={legs.length >= 8}
          className="bg-slate-100 hover:bg-slate-200 text-slate-800 font-black text-xs px-3.5 py-2 rounded-lg border border-slate-300 transition disabled:opacity-40"
        >
          + Add Leg ({legs.length}/8)
        </button>

        <div className="flex flex-wrap items-center gap-3">
          <div>
            <label className="block text-[10px] font-black uppercase text-slate-500">
              Stake ($)
            </label>
            <input
              type="number"
              value={stake}
              onChange={(e) => setStake(e.target.value)}
              className="w-24 border border-slate-300 rounded-lg px-2.5 py-1.5 text-xs font-black"
            />
          </div>
          <div>
            <label className="block text-[10px] font-black uppercase text-slate-500">
              Bookie Multi Price
            </label>
            <input
              type="number"
              step={mode === 'DECIMAL' ? '0.01' : '1'}
              value={offeredMultiOdds}
              onChange={(e) => setOfferedMultiOdds(e.target.value)}
              className="w-28 border border-amber-400 bg-amber-50/50 rounded-lg px-2.5 py-1.5 text-xs font-black"
            />
          </div>
        </div>
      </div>

      <div className="bg-slate-900 text-white rounded-xl p-5 border-l-4 border-emerald-500 space-y-3">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <span className="text-xs uppercase tracking-wider text-slate-400 font-bold">
              Bookmaker SGM Haircut / Skim
            </span>
            <div className="text-3xl font-black text-amber-400">
              {trueMultiDecimal > 1 && bookieMultiDecimal > 1
                ? `${skimPercent.toFixed(1)}%`
                : '0.0%'}
            </div>
            <span className={`inline-block mt-2 text-xs font-extrabold px-2.5 py-1 rounded ${multiVerdict.badge}`}>
              {multiVerdict.label}
            </span>
          </div>

          <div className="grid grid-cols-3 gap-3 text-center bg-slate-800/80 p-3.5 rounded-lg">
            <div>
              <div className="text-[10px] text-slate-400 font-bold">TRUE MULTI</div>
              <div className="text-base font-black text-emerald-400">
                {trueMultiDecimal > 1 ? `${trueMultiDecimal.toFixed(2)}x` : '—'}
              </div>
              <div className="text-[10px] text-slate-400">
                {truePayout > 0 ? `$${truePayout.toFixed(0)} return` : '—'}
              </div>
            </div>
            <div>
              <div className="text-[10px] text-slate-400 font-bold">BOOKIE OFFER</div>
              <div className="text-base font-black text-white">
                {bookieMultiDecimal > 1 ? `${bookieMultiDecimal.toFixed(2)}x` : '—'}
              </div>
              <div className="text-[10px] text-slate-400">
                {bookiePayout > 0 ? `$${bookiePayout.toFixed(0)} return` : '—'}
              </div>
            </div>
            <div>
              <div className="text-[10px] text-slate-400 font-bold">SHAVED OFF</div>
              <div className="text-base font-black text-red-400">
                {payoutHaircut > 0 ? `-$${payoutHaircut.toFixed(0)}` : '$0'}
              </div>
              <div className="text-[10px] text-slate-400">Hidden Tax</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
