'use client';

import React from 'react';
import Link from 'next/link';

const ROOSTER_PILLARS = [
  {
    badge: 'LANE 01 • BACK SHORTY',
    title: '⏱️ Clock-Verified Shorties',
    border: 'border-emerald-600',
    tagStyle: 'bg-emerald-100 text-emerald-900',
    desc: 'We never dodge a short-priced favourite just to look clever. When early split clocks, track bias, and true-price math confirm a shorty is lengths clear, we back it with conviction.',
  },
  {
    badge: 'LANE 02 • FADE SHORTY',
    title: '🛑 False Shorty Traps',
    border: 'border-red-600',
    tagStyle: 'bg-red-100 text-red-900',
    desc: 'Bookies compress hype runners on brand name and public mug money. When sectional splits or late team/surface shifts expose a fragile favourite, we lay off the trap and pivot to the overlay.',
  },
  {
    badge: 'LANE 03 • VALUE OVERLAY',
    title: '🎯 Mispriced Value Overlays',
    border: 'border-amber-500',
    tagStyle: 'bg-amber-100 text-amber-900',
    desc: 'Once false shorties are stripped out, true mathematical overlays surface at bigger odds—runners whose tempo map and true win share beat the bookmaker line.',
  },
  {
    badge: 'LANE 04 • NO-BET DISCIPLINE',
    title: '🛡️ Taxed Market & No-Bet Calls',
    border: 'border-slate-700',
    tagStyle: 'bg-slate-200 text-slate-800',
    desc: 'Protecting your bankroll beats forcing action. If bookmaker overround exceeds 7.5% or pre-jump variables are messy, the Rooster calls an official No-Bet.',
  },
];

const SAMPLE_SLATE = [
  {
    code: 'VR-01',
    sport: 'RACING • SPRINT SECTIONAL AUDIT',
    verdict: 'FADE SHORTY → OVERLAY',
    verdictClass: 'bg-red-100 text-red-900 border border-red-300',
    headline: 'Public $1.55 Fav vs. $4.40 Inside-Draw Closer',
    summary:
      'Favourite burned early energy in last two 400m splits and draws wide into a headwind. True price sits at $2.15—leaving clear overlay value on the rail runner.',
  },
  {
    code: 'VR-02',
    sport: 'NRL / COMBAT • CLOCK & LINE CHECK',
    verdict: 'BACK SHORTY ($1.48)',
    verdictClass: 'bg-emerald-100 text-emerald-900 border border-emerald-300',
    headline: 'Verified Shorty Passing the Overround Filter',
    summary:
      'Market margin sits at a sharp 3.8%, and late lineup confirmation locks in a 6.5% true-share edge. No need to get cute—take the verified price.',
  },
];

export default function VelocityRoosterPage() {
  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      {/* Broadcast Top Bar */}
      <header className="bg-slate-900 text-white border-b-4 border-amber-500">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="bg-amber-500 text-slate-950 font-black text-xs px-2.5 py-1 rounded uppercase tracking-wider">
              🐓 Velocity Rooster
            </span>
            <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider hidden sm:inline">
              VIP Market Sanity &amp; Sectional Desk
            </span>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/audit" className="text-xs font-bold text-slate-300 hover:text-amber-400">
              Mack Audit ⚡
            </Link>
            <Link href="/" className="text-xs font-bold text-amber-400 hover:underline">
              ← Mack Sports Desk
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-8 space-y-8">
        {/* Hero Banner */}
        <section className="bg-slate-900 text-white rounded-2xl p-6 md:p-8 border-l-4 border-emerald-500 shadow-sm space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="bg-emerald-800 text-emerald-100 text-[11px] font-black px-2.5 py-1 rounded uppercase tracking-wider">
              Rational Market Auditor
            </span>
            <span className="bg-amber-500/20 text-amber-300 border border-amber-500/40 text-[11px] font-bold px-2.5 py-1 rounded uppercase">
              Free Preview Active • $20/mo VIP Tier Queued
            </span>
          </div>
          <h1 className="text-2xl md:text-4xl font-black tracking-tight">
            Don’t Guess the Shorty. Audit the Clock &amp; the Price.
          </h1>
          <p className="text-sm md:text-base text-slate-300 max-w-3xl leading-relaxed">
            Velocity Rooster isn’t a mug tipster sheet pushing 15 speculative multis a day. We cross-examine
            sectional times, late market shifts, and bookmaker overrounds to tell you when to{' '}
            <span className="text-emerald-400 font-bold">back a bulletproof shorty</span>, when to{' '}
            <span className="text-amber-400 font-bold">fade a false favourite for an overlay</span>, and when to{' '}
            <span className="text-white font-bold">leave a taxed race completely alone</span>.
          </p>
          <div className="pt-2 flex flex-wrap gap-3">
            <Link
              href="/audit"
              className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs px-4 py-2.5 rounded-lg uppercase tracking-wider transition"
            >
              Launch Rooster Analyser ⚡
            </Link>
            <a
              href="#vip-tier"
              className="bg-slate-800 hover:bg-slate-700 text-white border border-slate-600 font-bold text-xs px-4 py-2.5 rounded-lg uppercase tracking-wider transition"
            >
              View $20/mo VIP Roadmap ↓
            </a>
          </div>
        </section>


                {/* 4 Rooster Pillars */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-black text-slate-900 uppercase tracking-tight">
              The 4-Lane Rooster Operating System
            </h2>
            <span className="text-xs font-bold text-slate-500">Zero Hype • Pure Math</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {ROOSTER_PILLARS.map((pillar) => (
              <div
                key={pillar.title}
                className={`bg-white rounded-xl border border-slate-200 border-l-4 ${pillar.border} p-5 shadow-sm space-y-2.5`}
              >
                <span className={`inline-block text-[10px] font-black px-2 py-0.5 rounded uppercase ${pillar.tagStyle}`}>
                  {pillar.badge}
                </span>
                <h3 className="text-base font-black text-slate-900">{pillar.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{pillar.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Live Preview Slate */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-black text-slate-900 uppercase tracking-tight">
              Desk Sample: How the Rooster Reads a Card
            </h2>
            <Link href="/audit" className="text-xs font-black text-emerald-800 hover:underline">
              Test Your Own Odds →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {SAMPLE_SLATE.map((item) => (
              <div
                key={item.code}
                className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm flex flex-col justify-between gap-3"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold text-slate-500 uppercase">
                      {item.code} • {item.sport}
                    </span>
                    <span className={`text-[10px] font-black px-2 py-0.5 rounded ${item.verdictClass}`}>
                      {item.verdict}
                    </span>
                  </div>
                  <h3 className="text-base font-black text-slate-900">{item.headline}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{item.summary}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* VIP Tier Roadmap */}
        <section
          id="vip-tier"
          className="bg-white rounded-2xl border-2 border-amber-500 p-6 md:p-8 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6"
        >
          <div className="space-y-2 max-w-2xl">
            <span className="bg-amber-500 text-slate-950 text-[10px] font-black px-2.5 py-1 rounded uppercase tracking-wider">
              Velocity Rooster VIP • $20 / Month
            </span>
            <h2 className="text-xl md:text-2xl font-black text-slate-900">
              Clean Broadcast UI. Zero Ad Clutter. Full Card Verdicts.
            </h2>
            <p className="text-xs md:text-sm text-slate-600 leading-relaxed">
              While Mack Audit stays 100% free for quick overround checks, the upcoming Velocity Rooster VIP desk
              unlocks full Saturday racing sectional sheets, NRL/combat line-movement alerts, and official No-Bet
              card filters—built for disciplined punters who want signal over noise.
            </p>
          </div>
          <div className="shrink-0 flex flex-col items-start md:items-end gap-2">
            <Link
              href="/audit"
              className="bg-slate-900 hover:bg-slate-800 text-amber-400 border border-amber-500/40 font-black text-xs px-5 py-3 rounded-xl uppercase tracking-wider transition"
            >
              Use Free Preview Desk ⚡
            </Link>
            <span className="text-[11px] font-semibold text-slate-500">
              Subscriptions opening post-AdSense launch
            </span>
          </div>
        </section>
      </main>
    </div>
  );
}

