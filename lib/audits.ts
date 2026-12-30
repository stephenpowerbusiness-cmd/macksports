export type SportCategory =
  | "All"
  | "Racing"
  | "NRL"
  | "AFL"
  | "Cricket"
  | "NBA"
  | "NFL"
  | "MLB"
  | "MLS"
  | "EPL";

export interface AuditItem {
  id: string;
  sport: Exclude<SportCategory, "All">;
  tier: "Aussie Core" | "US Slate" | "Across the Pond";
  eventTitle: string;
  marketLabel: string;
  bookieOdds: number;
  opposingOdds: number;
  hitRateText: string;
  hitCount: number;
  sampleSize: number;
  verdictBadge: "VALUE EDGE" | "BOOKIE TAX" | "FAIR LINE";
  charlieNote: string;
  updatedAt: string;
}

export const SPORT_FILTERS: SportCategory[] = [
  "All",
  "Racing",
  "NRL",
  "AFL",
  "Cricket",
  "NBA",
  "NFL",
  "MLB",
  "MLS",
  "EPL",
];

export const DAILY_AUDITS: AuditItem[] = [
  {
    id: "rac-01",
    sport: "Racing",
    tier: "Aussie Core",
    eventTitle: "Eagle Farm R7 — Open Sprint (1200m)",
    marketLabel: "Top-3 Place vs. Fixed Win Overround",
    bookieOdds: 2.35,
    opposingOdds: 1.72,
    hitRateText: "8/10 Last Starts",
    hitCount: 8,
    sampleSize: 10,
    verdictBadge: "VALUE EDGE",
    charlieNote:
      "80% career place strike rate on firm tracks, yet the market implies just 42.6%. Classic afternoon bookie shade.",
    updatedAt: "Today • Desk Audit",
  },
  {
    id: "cri-01",
    sport: "Cricket",
    tier: "Aussie Core",
    eventTitle: "Australia Test — 1st Innings Top Order",
    marketLabel: "Steve Smith 35+ Runs Prop",
    bookieOdds: 1.85,
    opposingOdds: 1.95,
    hitRateText: "7/10 Home Tests",
    hitCount: 7,
    sampleSize: 10,
    verdictBadge: "VALUE EDGE",
    charlieNote:
      "Implied break-even is 54.1%, while his home tempo clears 35 in 70% of recent knocks.",
    updatedAt: "Today • Desk Audit",
  },
  {
    id: "nrl-01",
    sport: "NRL",
    tier: "Aussie Core",
    eventTitle: "Brisbane Broncos — Futures & Try Markets",
    marketLabel: "Reece Walsh Anytime Try / Line Tax",
    bookieOdds: 1.90,
    opposingOdds: 1.90,
    hitRateText: "5/10 Away Games",
    hitCount: 5,
    sampleSize: 10,
    verdictBadge: "BOOKIE TAX",
    charlieNote:
      "5.26% built-in juice on a coin-flip 50% hit rate. You are paying a hype tax on star power.",
    updatedAt: "Futures Watch",
  },
  {
    id: "nba-01",
    sport: "NBA",
    tier: "US Slate",
    eventTitle: "US Slate — Guard Points + Assists",
    marketLabel: "25+ P+A Alt Line Audit",
    bookieOdds: 2.10,
    opposingOdds: 1.82,
    hitRateText: "7/10 With 32+ Mins",
    hitCount: 7,
    sampleSize: 10,
    verdictBadge: "VALUE EDGE",
    charlieNote:
      "True probability sits near 46.4% after stripping the 7.5% hold—strong edge when starters log full run.",
    updatedAt: "US Slate",
  },
  {
    id: "epl-01",
    sport: "EPL",
    tier: "Across the Pond",
    eventTitle: "Premier League — Shots on Target",
    marketLabel: "Striker 2+ SOT Market",
    bookieOdds: 1.75,
    opposingOdds: 2.05,
    hitRateText: "6/10 Home Fixtures",
    hitCount: 6,
    sampleSize: 10,
    verdictBadge: "FAIR LINE",
    charlieNote:
      "57.1% implied vs. 60% actual hit rate—thin edge once the 5.9% bookmaker margin is factored in.",
    updatedAt: "UK Wire",
  },
];
