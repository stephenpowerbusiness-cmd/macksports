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
  id: "mcg-day2-recap-01",
  title: "Australia Bowled Out for 240 at MCG Day 2 | AUS vs NZ 3rd Test Live Recap",
  host: "Mack Sports Desk",
  publishedAt: "Dec 27, 2026",
  duration: "0:13",
  summary:
    "Full Boxing Day Test Day 2 wrap from the MCG: Australia bowled out for 240 after Todd Murphy's gutsy 28 and Kyle Jamieson's 4/62, handing New Zealand total control heading into the evening session.",
  videoUrl: "https://youtube.com/shorts/PufeU50cJsY?si=ZTukXeIJa6y4IbtU",
};

export const STUDIO_GRABS: StudioGrab[] = [
  {
    id: "grab-doumbe-paul-ko6",
    tag: "BOXING • DUBAI RECAP",
    title: "Round 6 Again: Cédric Doumbé Flattens Jake Paul—Before KSI Hijacks the Ring",
    videoUrl: "https://youtube.com/shorts/td9k7zMOGDk?si=ll-bUWFWEkQKpZS6",
    articleSlug: "round-6-again-cedric-doumbe-flattens-jake-paul-dubai",
  },
  {
    id: "grab-epl-draw-trap",
    tag: "MACK AUDIT ⚡ • PREMIER LEAGUE",
    title: "Boxing Day Premier League Fallout & The 3-Way Draw Overround Trap",
    videoUrl: "https://youtube.com/shorts/wTcS5OjaM7o?si=tZgLvAREUdvwLJ-z",
    articleSlug: "boxing-day-premier-league-fallout-title-race-pressure-top-four-squeeze-3-way-draw-trap",
  },
  {
    id: "grab-mcg-day2-01",
    tag: "MACK SPORTS ⚡ • CRICKET",
    title: "Australia Bowled Out for 240 at MCG Day 2 | AUS vs NZ 3rd Test Live Recap",
    videoUrl: "https://youtube.com/shorts/PufeU50cJsY?si=ZTukXeIJa6y4IbtU",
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
