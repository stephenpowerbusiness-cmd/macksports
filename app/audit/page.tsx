"use client";

import React, { useState } from "react";
import Link from "next/link";
import { DAILY_AUDITS, SPORT_FILTERS, SportCategory, AuditItem } from "@/lib/audits";

export default function MackAuditPage() {
  const [selectedSport, setSelectedSport] = useState<SportCategory>("All");
  const [oddsA, setOddsA] = useState<string>("2.35");
  const [oddsB, setOddsB] = useState<string>("1.72");
  const [hits, setHits] = useState<string>("8");
  const [games, setGames] = useState<string>("10");
  const [activeLabel, setActiveLabel] = useState<string>("Eagle Farm R7 — Top-3 Place");

  const numA = parseFloat(oddsA) || 0;
  const numB = parseFloat(oddsB) || 0;
  const impA = numA > 1 ? (1 / numA) * 100 : 0;
  const impB = numB > 1 ? (1 / numB) * 100 : 0;
  const totalImplied = impA + impB;
  const overround = totalImplied > 0 ? totalImplied - 100 : 0;
  const trueProbA = totalImplied > 0 ? (impA / totalImplied) * 100 : 0;
  const fairOddsA = trueProbA > 0 ? 100 / trueProbA : 0;

  const hitNum = parseFloat(hits) || 0;
  const gameNum = parseFloat(games) || 1;
  const actualHitRate = gameNum > 0 ? (hitNum / gameNum) * 100 : 0;
  const edgeDelta = actualHitRate - impA;

  const loadAudit = (item: AuditItem) => {
    setOddsA(item.bookieOdds.toFixed(2));
    setOddsB(item.opposingOdds.toFixed(2));
    setHits(String(item.hitCount));
    setGames(String(item.sampleSize));
    setActiveLabel(`${item.sport}: ${item.marketLabel}`);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const filteredAudits =
    selectedSport === "All"
      ? DAILY_AUDITS
      : DAILY_AUDITS.filter((a) => a.sport === selectedSport);

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 pb-16">
       <section className="bg-[#0F172A] text-white border-b-4 border-[#D97706]">
        <div className="max-w-6xl mx-auto px-4 pt-4 pb-8">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-5">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider text-emerald-400 hover:text-emerald-300 transition"
            >
              <span>← Back to Mack Sports Desk</span>
            </Link>
            <Link
              href="/studio"
              className="text-xs font-extrabold uppercase tracking-wider text-slate-300 hover:text-white transition"
            >
              24/7 Live Studio 📺
            </Link>
          </div>

          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#065F46] text-emerald-100 text-xs font-bold uppercase tracking-wider mb-3">
                <span>⚡ Mack Audit Desk • Charlie V. Wilson</span>
              </div>
              <h1 className="text-3xl md:text-4xl font-black tracking-tight">
                Prop Hit-Rate &amp; Bookie Tax Watchdog
              </h1>
              <p className="text-slate-300 mt-2 max-w-2xl text-sm md:text-base">
                Strip out hidden bookmaker overround and test player prop &amp; racing hit rates against break-even math before you take a price.
              </p>
            </div>
            <div className="bg-slate-800/90 border border-slate-700 rounded-xl p-4 w-full md:w-72">
              <p className="text-xs uppercase tracking-wider text-[#D97706] font-bold">
                Charlie’s Desk Rule
              </p>
              <p className="text-xs text-slate-200 mt-1 leading-relaxed">
                &ldquo; Never judge a price by the payout alone—if the bookie hold tops 6% or the hit rate trails implied odds, walk away.&rdquo;
              </p>
            </div>
          </div>
        </div>
      </section>
      <div className="max-w-6xl mx-auto px-4 mt-8 space-y-8">
        <section className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-100">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#065F46]">
                Active Market Loaded
              </span>
              <h2 className="text-lg font-extrabold text-slate-900">{activeLabel}</h2>
            </div>
            <span className="text-xs font-semibold px-3 py-1 rounded-full bg-amber-50 text-amber-800 border border-amber-200">
              Analytics &amp; Math Verification Tool
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-5">
            <div>
              <label className="block text-xs font-bold text-slate-600 uppercase">
                Selection Odds (Decimal)
              </label>
              <input
                type="number"
                step="0.01"
                value={oddsA}
                onChange={(e) => setOddsA(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 font-bold text-slate-900"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-600 uppercase">
                Opposing / Field Odds
              </label>
              <input
                type="number"
                step="0.01"
                value={oddsB}
                onChange={(e) => setOddsB(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 font-bold text-slate-900"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-600 uppercase">
                Recent Hits (Prop / Form)
              </label>
              <input
                type="number"
                value={hits}
                onChange={(e) => setHits(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 font-bold text-slate-900"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-600 uppercase">
                Sample Size (Runs / Games)
              </label>
              <input
                type="number"
                value={games}
                onChange={(e) => setGames(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 font-bold text-slate-900"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6 pt-5 border-t border-slate-100">
            <div className="bg-slate-50 rounded-xl p-3 border border-slate-200">
              <p className="text-xs text-slate-500 font-semibold">Break-Even Implied</p>
              <p className="text-xl font-black text-slate-900">{impA.toFixed(1)}%</p>
            </div>
            <div className="bg-slate-50 rounded-xl p-3 border border-slate-200">
              <p className="text-xs text-slate-500 font-semibold">Bookie Tax (Overround)</p>
              <p className={`text-xl font-black ${overround > 6 ? "text-red-600" : "text-[#065F46]"}`}>
                +{overround.toFixed(2)}%
              </p>
            </div>
            <div className="bg-slate-50 rounded-xl p-3 border border-slate-200">
              <p className="text-xs text-slate-500 font-semibold">True No-Vig Price</p>
              <p className="text-xl font-black text-slate-900">${fairOddsA.toFixed(2)}</p>
            </div>
            <div className="bg-slate-50 rounded-xl p-3 border border-slate-200">
              <p className="text-xs text-slate-500 font-semibold">Form Hit-Rate Edge</p>
              <p className={`text-xl font-black ${edgeDelta >= 0 ? "text-[#065F46]" : "text-red-600"}`}>
                {edgeDelta >= 0 ? `+${edgeDelta.toFixed(1)}%` : `${edgeDelta.toFixed(1)}%`}
              </p>
            </div>
          </div>
        </section>
        <section>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-xl font-black text-slate-900">
              Daily Desk Audits &amp; Prop Watchlist
            </h2>
            <span className="text-xs font-semibold text-slate-500">
              Aussie Core • US Slate • EPL
            </span>
          </div>

          <div className="flex gap-2 overflow-x-auto pb-2">
            {SPORT_FILTERS.map((sport) => (
              <button
                key={sport}
                onClick={() => setSelectedSport(sport)}
                className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition ${
                  selectedSport === sport
                    ? "bg-[#065F46] text-white shadow-sm"
                    : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-100"
                }`}
              >
                {sport}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            {filteredAudits.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-extrabold uppercase tracking-wider text-[#065F46]">
                      {item.sport} • {item.tier}
                    </span>
                    <span
                      className={`text-xs font-black px-2.5 py-0.5 rounded-full ${
                        item.verdictBadge === "VALUE EDGE"
                          ? "bg-emerald-100 text-emerald-800"
                          : item.verdictBadge === "BOOKIE TAX"
                          ? "bg-red-100 text-red-800"
                          : "bg-amber-100 text-amber-800"
                      }`}
                    >
                      {item.verdictBadge}
                    </span>
                  </div>
                  <h3 className="text-base font-black text-slate-900 mt-2">
                    {item.eventTitle}
                  </h3>
                  <p className="text-sm font-semibold text-slate-700">{item.marketLabel}</p>
                  <div className="flex flex-wrap gap-3 mt-3 text-xs font-bold text-slate-600">
                    <span className="bg-slate-100 px-2.5 py-1 rounded">
                      Price: ${item.bookieOdds.toFixed(2)}
                    </span>
                    <span className="bg-slate-100 px-2.5 py-1 rounded">
                      Form: {item.hitRateText}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 mt-3 leading-relaxed border-l-2 border-[#D97706] pl-3">
                    {item.charlieNote}
                  </p>
                </div>

                <button
                  onClick={() => loadAudit(item)}
                  className="mt-4 w-full py-2.5 rounded-xl bg-[#0F172A] hover:bg-slate-800 text-white text-xs font-extrabold tracking-wide transition"
                >
                  Load Into Calculator ⚡
                </button>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
