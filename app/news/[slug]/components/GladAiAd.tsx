interface GladAiAdProps {
  variant?: 'leaderboard' | 'sidebar';
}

export default function GladAiAd({ variant = 'leaderboard' }: GladAiAdProps) {
  const gladUrl = 'https://vercel.app';

  if (variant === 'sidebar') {
    return (
      <a
        href={gladUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="block rounded-xl border-2 border-emerald-900 bg-white p-5 shadow-sm transition hover:border-amber-500 hover:shadow-md"
      >
        <div className="mb-2 inline-block rounded bg-emerald-950 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-400">
          Tradie Partner • Free Beta
        </div>
        <h3 className="text-lg font-extrabold leading-snug text-slate-900">
          Stop Losing Weekend Quotes.
        </h3>
        <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
          Speak your job notes for 30 seconds. <strong>Glad AI</strong> writes the quote &amp; connects you with local Brisbane homeowners.
        </p>
        <div className="mt-4 w-full rounded-lg bg-emerald-950 py-2.5 text-center text-xs font-bold uppercase tracking-wide text-white transition hover:bg-emerald-800">
          Try Glad AI Free →
        </div>
      </a>
    );
  }

  return (
    <a
      href={gladUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="my-4 flex flex-col items-start justify-between gap-3 rounded-xl border-2 border-emerald-900 bg-white px-5 py-3.5 shadow-sm transition hover:border-amber-500 sm:flex-row sm:items-center"
    >
      <div>
        <div className="flex items-center gap-2">
          <span className="rounded bg-emerald-950 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-400">
            Sponsor • Glad AI
          </span>
          <span className="text-xs font-semibold text-emerald-900">
            Built for Aussie Tradies
          </span>
        </div>
        <p className="mt-1 text-sm font-extrabold text-slate-900 sm:text-base">
          Turn 30-Second Voice Notes Into Ready-to-Send Quotes — Free Beta Testers Wanted
        </p>
      </div>
      <span className="shrink-0 rounded-lg bg-emerald-950 px-4 py-2 text-xs font-bold uppercase tracking-wide text-white">
        Test Free →
      </span>
    </a>
  );
}
