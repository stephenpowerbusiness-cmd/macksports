export type DeskAuditItem = {
  id: string;
  sport: string;
  event: string;
  matchup: string;
  verdictBadge: string;
  overroundTag: string;
  selectionA: { name: string; odds: string };
  selectionB: { name: string; odds: string };
  angles: string[];
};

export const DAILY_AUDITS: DeskAuditItem[] = [
  {
    id: 'early-swing-totals-audit',
    sport: 'CRICKET • BOXING DAY & BBL|16',
    event: 'MCG 1st Innings & SCG Night Totals Watch',
    matchup: 'Innings Total UNDER vs. Overpriced OVER Line',
    verdictBadge: 'SYSTEMATIC UNDER EDGE 🎯',
    overroundTag: '4.6% Margin • Swing Tax',
    selectionA: { name: 'Innings Total OVER (Public Line)', odds: '1.88' },
    selectionB: { name: 'Innings Total UNDER (Swing Read)', odds: '1.94' },
    angles: [
      'Early Swing Physics: Live grass and cloudy skies suppress first-hour boundary rates by 20–30%.',
      'Systematic Overpricing: Retail bookies anchor totals to flat-deck averages, inflating the OVER line.',
      'Mack Audit Play: Load into the calculator and tap "Track / Tempo Overlay (+6.0% B)" to expose the true UNDER price.',
    ],
  },
  {
    id: 'false-shorty-sprint-audit',
    sport: 'RACING • SPRINT SECTIONAL WATCH',
    event: 'Public Hype Fav vs. Inside-Draw Closer',
    matchup: 'False Shorty ($1.55) vs. Overlay Runner ($4.40)',
    verdictBadge: 'FADE SHORTY TRAP 🛑',
    overroundTag: '6.8% Margin • Clock Fade',
    selectionA: { name: 'Public Hype Favourite', odds: '1.55' },
    selectionB: { name: 'Inside-Draw Sectional Overlay', odds: '4.40' },
    angles: [
      'Clock Warning: Shorty burned early energy in back-to-back 400m splits and draws wide into a headwind.',
      'True Price Gap: Stripping out mug money puts the favourite closer to $2.15, leaving clear overlay value on the rail.',
      'Mack Audit Play: Load into the calculator and toggle "False Shorty Trap (-8.5% A)" to see the real split.',
    ],
  },
  {
    id: 'clock-verified-shorty-audit',
    sport: 'NRL / COMBAT • LINE & OVERROUND CHECK',
    event: 'Sharp Market Line Verification',
    matchup: 'Clock-Verified Shorty ($1.48) vs. Underdog ($2.75)',
    verdictBadge: 'BACK SHORTY ⏱️',
    overroundTag: '3.9% Margin • Sharp Line',
    selectionA: { name: 'Clock-Verified Favourite', odds: '1.48' },
    selectionB: { name: 'Market Underdog', odds: '2.75' },
    angles: [
      'Clean Overround: Market margin sits under 4.5%, meaning bookies are not taxing the short price.',
      'Verified Edge: Late lineup and sectional benchmarks confirm a +6.5% true-share advantage—no need to get cute.',
      'Mack Audit Play: Load into the calculator and tap "Clock-Verified Shorty (+6.5% A)" to verify break-even odds.',
    ],
  },
];
