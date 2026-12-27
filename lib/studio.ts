export interface StudioEpisode {
  id: string;
  title: string;
  host: string;
  publishedAt: string;
  duration: string;
  summary: string;
  videoUrl: string;
  relatedSlug?: string;
}

export interface StudioGrab {
  id: string;
  tag: string;
  title: string;
  videoUrl: string;
  articleSlug: string;
}

export const FEATURED_EPISODE: StudioEpisode = {
    id: "mcg-day2-stumps-01",
  title: "MCG Day 2 Stumps: NZ 3/109 Trail Australia 228 by 119 | 3rd Test Recap",
  host: "Mack Sports Desk",
  publishedAt: "Dec 27, 2026",
  duration: "0:16",
  summary:
    "Official Boxing Day Test Day 2 Stumps wrap from the MCG: New Zealand close at 3/109 trailing Australia's 228 by 119 runs after Pat Cummins' fighting 58 and late wickets from Boland, Hazlewood, and Todd Murphy.",
  videoUrl: "https://youtube.com/shorts/IpusAhp10Dk?si=5hO1hSAFRJujmpvJ",
};

export const STUDIO_GRABS: StudioGrab[] = [
   {
    id: "grab-saint-davey-01",
    tag: "EDITORIAL • CRICKET",
    title: "Saint Davey: Australian Cricket’s Most Misunderstood Hero?",
    videoUrl: "https://youtube.com/shorts/4xv_9XC-sHA?si=ujjkB7iGaf9BfcAE",
    articleSlug: "saint-davey-australian-crickets-perpetual-victim-rbt-seat-swap-sandpapergate",
  },
  {
    id: "grab-doumbe-paul-ko6",
    tag: "BOXING • DUBAI RECAP",
    title: "Round 6 Again: Cédric Doumbé Flattens Jake Paul—Before KSI Hijacks the Ring",
    videoUrl: "https://youtube.com",
    articleSlug: "round-6-again-cedric-doumbe-flattens-jake-paul-dubai",
  },
  {
    id: "grab-epl-draw-trap",
    tag: "MACK AUDIT ⚡ • PREMIER LEAGUE",
    title: "Boxing Day Premier League Fallout & The 3-Way Draw Overround Trap",
    videoUrl: "https://youtube.com",
    articleSlug: "boxing-day-premier-league-fallout-title-race-pressure-top-four-squeeze-3-way-draw-trap",
  },
  {
    id: "grab-mcg-day2-01",
    tag: "MACK SPORTS ⚡ • CRICKET",
    title: "Australia Bowled Out for 240 at MCG Day 2 | AUS vs NZ 3rd Test Live Recap",
    videoUrl: "https://youtube.com",
    articleSlug: "four-changes-zero-margin-australia-hits-panic-button-mcg-boxing-day-test",
  },
];

/* PARKED FOR TONIGHT — CHARLIE V PILOT #1:
export const CHARLIE_V_PILOT: StudioEpisode = {
  id: "charlie-v-pilot-01",
  title: "The Charlie V Show — Pilot #1: Dubai Reality Check, Eels Gamble & MCG 6mm Grass",
  host: "Charlie V. Wilson",
  publishedAt: "Dec 27, 2026",
  duration: "13:30",
  summary:
    "Jake Paul's Round 6 folding against Cédric Doumbé, Parramatta's Lincoln Fletcher vs. Bulldogs trade-off, Josh Hannay's Gold Coast test, and the first Charlie V Audit.",
  videoUrl: "https://youtube.com",
  relatedSlug: "round-6-again-cedric-doumbe-flattens-jake-paul-dubai",
};
*/
