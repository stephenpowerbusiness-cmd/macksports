export interface SeriesLink {
  part: string;
  title: string;
  slug: string;
  status: "LIVE" | "NEXT"
}

export interface Article {
  slug: string;
  sport: string;
  headline: string;
  summary: string;
  author: string;
  publishedAt: string;
  readTime: string;
  videoUrl?: string;
  slides: { tag: string; title: string; body: string }[];
  content: string[];
  series?: {
    name: string;
    items: SeriesLink[];
  };
    leadVideoUrl?: string;
  leadVideoTitle?: string;
}

export const ARTICLES: Article[] = [
       /* DRAFT 1 — UNCOMMENT SATURDAY (JAN 2, 2027)
  {
    slug: "scg-series-decider-why-selectors-cant-put-mitchell-starc-on-ice",
    sport: "Cricket",
    headline: "SCG Series Decider: Why Selectors Can’t Put Mitchell Starc on Ice",
    summary:
      "With Australia staring down a potential first home Test series defeat to New Zealand in 33 years, Mitchell Starc’s Saturday fitness test is about winning Monday’s SCG decider—not protecting him for India.",
    author: "Charlie V. Willison",
    publishedAt: "Jan 2, 2027",
    readTime: "3 min read",
    slides: [
      {
        tag: "SCG SERIES DECIDER • PART 1",
        title: "Home Streak on the Line",
        body: "Australia faces its first home Test series loss to New Zealand in 33 years if Tom Latham’s Black Caps escape Sydney unbeaten.",
      },
      {
        tag: "FITNESS TEST • PART 2",
        title: "Starc & Renshaw Return",
        body: "Sidelined since tearing his hamstring in Adelaide, Mitchell Starc faces a decisive Saturday bowling test alongside fellow returnee Matt Renshaw.",
      },
      {
        tag: "SELECTION CALL • PART 3",
        title: "No Holding Back for India",
        body: "Despite the five-Test India tour departing 24 hours after Sydney wraps up, Starc insists his sole focus is Monday’s first ball.",
      },
      {
        tag: "MACK AUDIT WATCH • PART 4",
        title: "Track Team Sheet Price Swings",
        body: "When a frontline strike bowler clears medicals late, match odds swing sharply—run revised Australia win quotes through Mack Audit first.",
      },
    ],
    content: [
      "With Australia staring down a potential first home Test series defeat to New Zealand in 33 years, the selection room conversation ahead of Monday’s series decider at the SCG comes down to a simple question: do you protect Mitchell Starc for India, or do you throw everything at winning the match right in front of you?",
      "Starc, sidelined since tearing his hamstring in Adelaide and missed desperately during the Boxing Day draw at the MCG, was back running and batting in the SCG nets before facing a decisive Saturday bowling test. The 36-year-old quick didn't mince words when asked about balancing Monday’s crunch clash against Australia’s five-Test tour of India departing the day after Sydney wraps up.",
      "'I’m purely looking at this week; I’m not focused at all about the flight in 10 days' time,' Starc said.",
      "On this desk, that is the exact mentality every selector should be backing. You do not hold back your strike weapon in a live home Test series—especially not at the SCG with the Trans-Tasman Trophy on the line. Alongside fellow hamstring returnee Matt Renshaw, who sprinted cleanly between wickets in a bid to reclaim his opening spot from Jake Weatherald, Starc’s presence changes the entire psychological equation for Tom Latham’s Black Caps.",
      "Yes, the India flight leaves 24 hours after the final ball in Sydney. And yes, Starc has openly admitted he won't walk onto the park if he risks leaving Australia a bowler short. But if he passes his full-tilt bowling spell with medical clearance, there is no 'risk versus reward' debate to be had. You pick your best XI, square the series 1-1, and worry about Bengaluru once the trophy is back in the cabinet.",
      "Charlie’s Desk Verdict: If Starc clears Saturday’s nets session at 100%, he takes the new ball on Monday morning. You don't trade a live home Test for a flight ticket.",
    ],
  },
  */

  /* DRAFT 2 — UNCOMMENT SUNDAY (JAN 3, 2027)
  {
    slug: "life-after-payne-haas-why-xavier-willison-holds-keys-brisbane-2027",
    sport: "NRL",
    headline: "Life After Payne Haas: Why Xavier Willison Holds the Keys to Brisbane’s 2027 Season",
    summary:
      "With Payne Haas reuniting with Wayne Bennett at South Sydney, 24-year-old Xavier Willison steps into Brisbane’s alpha forward role—with his 2028 PNG Chiefs exit already looming.",
    author: "Charlie V. Willison",
    publishedAt: "Jan 3, 2027",
    readTime: "3 min read",
    slides: [
      {
        tag: "RED HILL RESET • PART 1",
        title: "The Post-Haas Era Begins",
        body: "Payne Haas’s blockbuster move to South Sydney leaves the biggest hole in Brisbane’s engine room in over a decade.",
      },
      {
        tag: "NEXT MAN UP • PART 2",
        title: "Willison’s Audition Year",
        body: "At 24, Xavier Willison takes over as Brisbane’s premier middle forward—while already signed to join the expansion PNG Chiefs in 2028.",
      },
      {
        tag: "REINFORCEMENTS • PART 3",
        title: "Veteran Grit Added",
        body: "Mitch Barnett, Shawn Blore, Dane Gagai, and Jonah Pezet arrive at Red Hill to bolster depth around Brisbane’s spine.",
      },
      {
        tag: "MACK AUDIT WATCH • PART 4",
        title: "Compare Futures Market Margins",
        body: "Off-season roster shake-ups inflate premiership futures margins—compare Brisbane and South Sydney prices on Mack Audit before locking in early bets.",
      },
    ],
    content: [
      "The calendar has flipped to 2027, and for the Brisbane Broncos, the post-Payne Haas era is officially no longer a hypothetical—it is the reality sitting squarely on the shoulders of Xavier Willison.",
      "With Haas packing his bags to reunite with Wayne Bennett at South Sydney—forming a terrifying Rabbitohs pack alongside Cameron Murray, David Fifita, and Tallis Duncan—Brisbane’s engine room has undergone its biggest structural shift in a decade. While the Broncos added veteran grit through Mitch Barnett, Shawn Blore, and Dane Gagai alongside playmaker Jonah Pezet, replacing the league’s premier front-rower comes down to internal elevation.",
      "Enter Willison. At 24, he now steps into the alpha middle-forward role at Red Hill—with one massive catch hanging over the entire campaign: he has already inked his deal to join the expansion PNG Chiefs in 2028.",
      "In rugby league, few situations test a club’s culture faster than asking a young star to lead a forward pack for 12 months while everyone in the building knows he is walking out the door next summer. Meanwhile, down at Redfern, Bennett gets a motivated Haas—provided his pre-season finger rehab stays on track—with everything to prove.",
      "Charlie’s Desk Verdict: Brisbane’s 2027 finals ceiling won't be decided by their outside backs. If Willison plays like a man auditioning for the NRL’s top tier rather than counting down the days to 2028, the Broncos stay in the premiership hunt. If not, South Sydney just pulled off the heist of the decade.",
    ],
  },
  */
     {
    slug: "eagle-farm-vo-rogue-plate-saturday-racing-desk-jan-2-2027",
    sport: "Racing",
    headline:
      "Eagle Farm Magic Millions Preludes: Track Bias, Big Market Plunges & Saturday Form Watch",
    summary:
      "True rail and a drying Good 4 deck set the stage at HQ today as Savagery Vibe, Tempranillo, and Military Tycoon headline heavy early market moves across Eagle Farm, Randwick, and Geelong.",
    author: "Tahlia Vance",
    publishedAt: "Jan 2, 2027",
    readTime: "3 min read",
    slides: [
      {
        tag: "EAGLE FARM HQ • TRACK & RAIL",
        title: "Good 4 Deck & True Rail",
        body: "Clear 30°C skies and a Penetrometer 6.3 Good 4 surface give every runner an even shot down the Ascot straight ahead of Race 1 at 12:18 PM AEST.",
      },
      {
        tag: "EARLY MARKET PLUNGE • RACE 1",
        title: "Tempranillo $5.50 into $3.00",
        body: "Chris Waller’s runner (No.14, Ben Thompson) has been hammered in early betting off a narrow beaten-favourite run here last start.",
      },
      {
        tag: "FEATURE WATCH • RACES 7 & 8",
        title: "Savagery Vibe & Vo Rogue Plate",
        body: "Tony Gollan’s Savagery Vibe ($5.00 into $2.60) headlines the Nudgee Stakes before Legality ($3.00) and Spicy Miss clash in the G3 Vo Rogue Plate.",
      },
      {
        tag: "INTERSTATE MOVERS • NSW & VIC",
        title: "Saltwater & Roulette King Firmed",
        body: "Royal Randwick R4 Saltwater ($10 into $3.80) and Geelong R8 Roulette King ($11 into $6.00) lead the strongest morning pushes down south.",
      },
    ],
    content: [
      "Brisbane racing takes centre stage today as Eagle Farm hosts the Magic Millions Preludes—highlighted by the Group 3 Vo Rogue Plate (Race 8), the Nudgee Stakes (Race 7), The Buffering (Race 6), and The Eagle Way (Race 5). With the rail in the True position and clear skies pushing temperatures toward 30°C, the surface is rated a Good 4 (Penetrometer 6.3), giving every runner an even shot down the long Ascot straight.",
      "Early market movers tell the story of where the smart money is landing at HQ. In the opener (12:18 PM AEST), Chris Waller’s Tempranillo (R1 No.14, Ben Thompson) has been heavily backed from $5.50 into $3.00 off a narrow beaten-favourite effort here last start, taking on last-start Boxing Day winner Shiny New Deel (No.1). In Race 4, Ciaron Maher’s mare Military Tycoon (No.8) has firmed from $4.50 into $2.80 after clocking a meeting-best final 400m sectional at Doomben.",
      "Further down the card, Tony Gollan’s Savagery Vibe (R7 No.1, Blake Shinn) has been crunched from $5.00 into $2.60 in the Nudgee Stakes, while Legality ($4.40 into $3.00) and Spicy Miss headline a sharp Group 3 Vo Rogue Plate in Race 8 (4:32 PM AEST).",
      "Interstate at Royal Randwick (Good 4, Rail +1m), the early plunges have targeted Saltwater in Race 4 ($10 into $3.80), Cardamom in Race 6 ($2.50 into $1.95), and Horseshoe Hill in Race 9 ($4.80 into $2.25). Down in Victoria for Geelong’s Black Pearl Stakes card, Orovero ($7.00 into $4.40 in R5) and Roulette King ($11 into $6.00 in R8) lead the morning firmer sheets.",
      "Tahlia’s Desk Verdict: With the rail True on a drying Good 4 at Eagle Farm, look for horses that can settle within four lengths of the speed and build momentum before the corner—Savagery Vibe in the Nudgee Stakes and Tempranillo in the opener map cleanly for the HQ setup.",
    ],
  },
  {
    slug: "fighter-script-wearing-thin-australian-summer-now-or-never-sabalenka",
    sport: "Tennis",
    headline: "The Fighter Script Is Wearing Thin: Why This Australian Summer Is Now or Never for Sabalenka",
    summary:
      "Aryna Sabalenka enters the Brisbane International with a clear runway after Elena Rybakina admitted physical and mental fatigue—but after going 0-for-4 in Grand Slams across 2026, her clutch edge is on trial.",
    author: "Charlie V. Willison",
    publishedAt: "Jan 1, 2027",
    readTime: "3 min read",
    slides: [
      {
        tag: "BRISBANE INTERNATIONAL • PART 1",
        title: "The Familiar Script",
        body: "Win or lose, Sabalenka’s post-match speech rarely changes—claiming emotional fire lifts her above the field—but her clutch winners dried up across 2026.",
      },
      {
        tag: "GRAND SLAM DROUGHT • PART 2",
        title: "0-for-4 Since 2025 US Open",
        body: "After falling in both the Australian and US Open finals to Rybakina and exiting early at Roland Garros and Wimbledon, the big-point magic is missing.",
      },
      {
        tag: "WINDOW CLOSING • PART 3",
        title: "Fearless Youth Closing In",
        body: "At 28, Sabalenka still hits harder than anyone on tour, but rising stars like Mirra Andreeva are no longer blinking in the big moments.",
      },
      {
        tag: "MACK AUDIT WATCH • PART 4",
        title: "Don't Overpay on Reputation",
        body: "Bookmakers still price Sabalenka as the clear Melbourne favorite on past pedigree—strip the outright market margin on Mack Audit before backing short quotes.",
      },
    ],
    content: [
      "Every January in Australia, the tennis world resets with the exact same wave of optimism—players, commentators, fans, and punters all convincing themselves that this is the summer their pick lifts the Daphne Akhurst Memorial Cup at Melbourne Park.",
      "On paper, Aryna Sabalenka enters the Brisbane International this week with what looks like a golden opening. World No. 1 Elena Rybakina has been candid about the physical and mental toll she has carried since her US Open triumph, leaving the top of the women’s draw looking vulnerable.",
      "Yet when you look past the pre-tournament hype and examine what actually happened on the court throughout 2026, a far less comfortable truth emerges for Sabalenka: since lifting her last major trophy at the 2025 US Open, the clutch edge that once separated her from the rest of the locker room has quietly gone missing.",
      "It has almost become an end-of-tournament punchline. Regardless of how a tight match unravels, we know the post-match script before she even sits down at the microphone: 'I’m a fighter until the end, yes I’m emotional, and I use that fire to rise to a level opponents can't match.'",
      "The problem is that by the back half of 2026, the emotion, the mid-point grunting, and the on-court frustration were all still at maximum volume—but the defining shots were no longer landing. During her peak run, when a Grand Slam final or semifinal tightened up, you could practically set your watch by Sabalenka uncorking a thumping return or painting the outside corner with a running down-the-line winner when it mattered most.",
      "In 2026, those moments went the other way. She fell short in both the Australian Open and US Open finals against Rybakina, suffered a stunning 10-game collapse against Diana Shnaider in Paris, bowed out early at Wimbledon, and finished the year with lopsided group-stage losses to Mirra Andreeva and Elina Svitolina at the WTA Finals.",
      "At 28, Sabalenka is no tennis pensioner—she remains one of the most powerful ball-strikers on tour. But in elite sport, windows close faster than anyone likes to admit. With younger, fearless contenders like Andreeva already swinging freely on the biggest stages, the possibilities are no longer endless.",
      "Charlie’s Desk Verdict: Rybakina’s admitted physical and mental fatigue gives Sabalenka a clear runway this month. If she can’t turn the volume back into big-point execution during this Australian summer, we may look back at 2027 as the year her peak window officially passed her by.",
    ],
  },
  {
    slug: "once-smitten-out-magic-millions-2yo-classic-eagle-farm-preludes",
    sport: "Racing",
    headline: "Shin Soreness KO’s Gold Coast Seed Once Smitten—Opening the Door for Saturday’s Eagle Farm Preludes",
    summary:
      "Gold Coast trainer Paul Shailer has scratched top two-year-old seed Once Smitten from next month’s $3m Magic Millions Classic after shin soreness struck, shifting the spotlight to Saturday’s Eagle Farm preludes.",
    author: "Mack Sports Racing Desk",
    publishedAt: "Dec 30, 2026",
    readTime: "3 min read",
    slides: [
      {
        tag: "MAGIC MILLIONS SHAKE-UP • PART 1",
        title: "Top Seed Scratched",
        body: "Paul Shailer’s unbeaten juvenile Once Smitten has been ruled out of the $3m Magic Millions 2YO Classic after pulling up shin sore.",
      },
      {
        tag: "GOLD COAST TO EAGLE FARM • PART 2",
        title: "Saturday’s Prelude Pressure",
        body: "With an automatic slot suddenly vacant, Shailer turns to Crescendoed and Iconic Scenes in Saturday’s 1200m Better Than Ready at Eagle Farm.",
      },
      {
        tag: "BLACK-TYPE TEST • PART 3",
        title: "McLean Unleashes Scheherazade",
        body: "Gold Coast rival Stephen McLean tests black-type winner Scheherazade in the Group 3 Buffering on the same Eagle Farm card.",
      },
      {
        tag: "MACK AUDIT WATCH • PART 4",
        title: "Check the Futures Overround",
        body: "When an early balloted seed drops out, bookies pad replacement prices—strip the market margin on Mack Audit before backing futures.",
      },
    ],
    content: [
      "The road to January’s $3 million Magic Millions 2YO Classic on the Gold Coast just suffered a major pre-New Year shock, with trainer Paul Shailer pulling top juvenile seed Once Smitten out of the series due to shin soreness.",
      "Once Smitten had stamped herself as one of Queensland’s sharpest early-season juveniles after leading all the way under Gold Coast lights on December 18 to lock in a guaranteed berth in the January feature. Instead of heading toward a final tune-up, the filly heads straight to the paddock to protect her autumn campaign.",
      "In two-year-old racing, one door slamming shut immediately creates a scramble for late ballot qualifiers—and all eyes now pivot north to Saturday’s Eagle Farm card.",
      "Shailer still holds strong cards for the carnival, turning his attention to stablemates Crescendoed and Iconic Scenes in Saturday’s 1200m Better Than Ready at Eagle Farm. Both juveniles now carry extra expectation to force their way into the final Magic Millions field with less than three weeks until the Gold Coast showcase.",
      "Meanwhile, fellow Gold Coast conditioner Stephen McLean is testing black-type winner Scheherazade in the Group 3 Buffering on the same Eagle Farm program, giving local punters plenty of genuine carnival form lines to dissect.",
      "From a market standpoint, late scratchings of guaranteed starters always trigger aggressive price reshuffles across futures boards. Bookmakers routinely slash the next tier of candidates while inflating total market overrounds—making it essential to run revised win and place prices through Mack Audit before stepping in.",
    ],
  },
  {
    slug: "flemington-new-years-eve-twilight-bagot-handicap-kensington-stakes",
    sport: "Racing",
    headline: "Twilight Fireworks and Stayers’ Traps: Inside Flemington’s New Year’s Eve Card",
    summary:
      "Flemington closes out 2026 under twilight skies tomorrow with the Listed Bagot Handicap and Kensington Stakes—two classic tempo and overround traps for punters.",
    author: "Mack Sports Racing Desk",
    publishedAt: "Dec 30, 2026",
    readTime: "3 min read",
    slides: [
      {
        tag: "FLEMINGTON NYE • PART 1",
        title: "Twilight Racing Meets Fireworks",
        body: "The VRC launches an eight-race twilight card from 4:15pm tomorrow ahead of the 9:30pm New Year’s Eve fireworks.",
      },
      {
        tag: "FEATURE DOUBLE • PART 2",
        title: "Bagot & Kensington Stakes",
        body: "The 2800m Listed Bagot Handicap tests genuine stamina while the 1400m Kensington Stakes brings sharp straight-six form lines.",
      },
      {
        tag: "JOCKEY WATCH • PART 3",
        title: "Late Market Moves Down the Straight",
        body: "With hot Victorian hoop Ethan Brown booked on key runners, late smart-money pushes in the final 10 minutes will be decisive.",
      },
      {
        tag: "MACK AUDIT RULE • PART 4",
        title: "Don’t Pay Staying Handicap Tax",
        body: "Open 2800m fields routinely carry bloated bookie margins—check true no-vig place prices on Mack Audit before building your quaddie.",
      },
    ],
    content: [
      "Melbourne’s racing calendar closes out 2026 in style tomorrow afternoon as Flemington hosts its annual New Year’s Eve twilight meeting, combining eight competitive races with a 9:30pm fireworks finale.",
      "Kicking off at 4:15pm local time, the card is anchored by a classic contrast in racing tests: the gruelling 2800-metre Listed Bagot Handicap for genuine stayers and the crisp 1400-metre Listed Kensington Stakes.",
      "With VRC chairman Vin Cox banking on another bumper holiday crowd down the Flemington lawn and in-form Victorian rider Ethan Brown taking key mounts across the afternoon, track bias and late betting moves will dictate the quaddie legs.",
      "Historically, twilight cards at headquarters reward horses that can settle smoothly off a true tempo rather than get caught wide chasing early speed into a stiffening afternoon breeze.",
      "For punters, the 2800m Bagot Handicap is also one of the classic market traps on the holiday calendar. Wide-open staying races invite bookmakers to pad fixed-odds percentages well above standard metropolitan levels, squeezing value out of mid-market runners.",
      "Before locking in an anchor leg or taking short odds on a late drifter, plug the top two market prices into Mack Audit to strip out the bookie hold and verify whether the price actually beats the horse’s true strike rate.",
    ],
  },
  {
    slug: "steve-smith-84-saved-australia-left-cummins-playing-rabbit",
    sport: "CRICKET",
    headline: "Steve Smith’s 84 Saved Australia—But Left Pat Cummins Playing the Rabbit",
    summary:
      "Steve Smith’s gritty 84 off 199 balls kept Australia alive at the MCG—but departing before Lunch left Pat Cummins and rookie Todd Murphy playing defense instead of hunting.",
    author: "Mack Sports Editorial Desk",
    publishedAt: "Dec 30, 2026",
    readTime: "3 min read",
    slides: [
      {
        tag: "MCG DAY 5 • PART 1",
        title: "84 Runs. One Big Catch.",
        body: "Steve Smith dragged Australia to 7/323 (lead 177) at the MCG—but falling before Lunch handed survival duty to Pat Cummins (16*) and rookie Todd Murphy (15*).",
      },
      {
        tag: "TIME = CURRENCY • PART 2",
        title: "Giving Up Time Cheaply",
        body: "Had Smith batted through to Lunch or past triple figures, Australia would have stripped New Zealand of the overs needed for a fourth-innings chase.",
      },
      {
        tag: "TACTICAL SHIFT • PART 3",
        title: "Hunter vs. The Rabbit",
        body: "Australia has spent 2026 surviving sessions instead of breaking opponents. One lower-order strike weapon flips the fielding captain’s plans immediately.",
      },
      {
        tag: "THE FIX • PART 4",
        title: "Unleash a BBL Blaster at No. 8",
        body: "When the tail already gets out for single digits, adding a 90+ strike-rate disruptor carries zero downside and massive psychological upside.",
      },
    ],
    content: [
      "At Lunch on Day 5 at the MCG, Australia sits at 7/323 with a lead of 177 runs—alive in the Boxing Day Test, yet staring down a familiar tactical trap.",
      "Every broadcast desk in the country is rightly applauding Steve Smith’s gritty 84 off 199 balls. In 40-degree heat on Day 4 and under relentless morning pressure on Day 5, the 37-year-old once again dragged Australia out of a hole when the top order faltered. Throughout 2026, Smith hasn’t suffered the kind of catastrophic single-digit collapse that ends careers overnight—instead, it has been a string of composed 20s, 40s, and 60s that left fans strangely fatigued because we have spent a decade expecting the Little General to turn every start into a match-killing 150.",
      "Today, he got to 84. It gave Australia a pulse. And yet, when Nathan Smith’s leg-cutter caught the edge before Lunch, it exposed the exact flaw in how Australia currently plays Test cricket.",
      "In Test cricket, runs are only half the currency on Day 5—time is the other half. Had Smith batted through to Lunch or pushed past triple figures, Australia wouldn’t just have 200+ runs on the board; they would have stripped New Zealand of the overs needed to mount a chase. Instead, Smith’s dismissal handed the survival shift to skipper Pat Cummins (16*) and rookie No. 9 Todd Murphy (15*).",
      "Asking your captain and a young spinner to dead-bat a firing Kiwi seam attack isn’t just exhausting—it forces Australia into a defensive shell. Rather than dictating terms, Australia is once again hoping to survive long enough to deny New Zealand a short-form, one-day-style run chase in the final two sessions. Australia has stopped playing like the feared hunter—and started playing like the rabbit trying to outrun the pack.",
      "Nobody is calling to drop Steve Smith. Even in his twilight chapter, his floor remains higher than almost anyone else in the dressing room. The real question for Australian selectors heading into Sydney and 2027 isn’t about replacing the maestro at No. 4—it is about injecting a genuine tactical disruptor at No. 7 or No. 8.",
      "Traditionalists will argue that picking a clean-striking, Big Bash-style power hitter in the lower order is reckless because they might get out quickly. Look at the scorecard, though: Australia’s current lower order already gets out without scoring. When your tail routinely walks back to the pavilion with single-digit returns anyway, there is almost zero downside to unleashing fresh blood who can strike at 95+ and turn 20 balls into 35 or 40 runs.",
      "Modern Test cricket isn’t won solely by attrition anymore—it is won by forcing the fielding captain to panic. Two clean sixes over mid-wicket push fielders back to the rope inside ten minutes, opening up easy singles for the set batter at the other end and creating mental blips in the opposition huddle that defensive grinding never will.",
      "Steve Smith did his job to keep the series alive at the MCG. But if Australia wants to reclaim its aura as the side teams fear walking out against, the next bold selection move isn’t pushing a legend out the door—it is pairing Smith’s class with a fearless lower-order wrecking ball.",
    ],
  },
  {
    slug: "forget-mitch-marsh-revival-unleash-nikhil-chaudhary-test-disruptor",
    sport: "CRICKET",
    headline: "Forget a Mitch Marsh Revival—Unleash Nikhil Chaudhary as Australia’s Test Disruptor",
    summary:
      "Test cricket’s substitute laws block a managed Mitchell Marsh cameo—so selectors should hand that fearless lower-order disruptor role to Tasmanian all-rounder Nikhil Chaudhary.",
    author: "Mack Sports Editorial Desk",
    publishedAt: "Dec 30, 2026",
    readTime: "3 min read",
    slides: [
      {
        tag: "THE PUB DEBATE • PART 1",
        title: "Why Not a Mitch Marsh Cameo?",
        body: "Marsh is smashing white-ball tons—but Law 24 blocks load-management subs in Tests, and he has locked in on the 2027 ODI World Cup.",
      },
      {
        tag: "THE LAW 24 BLOCK • PART 2",
        title: "No ‘Designated Hitter’ in Test Cricket",
        body: "Walking off to save legs triggers strict penalty time under Test laws—and Marsh no longer bowls red-ball overs to balance the attack.",
      },
      {
        tag: "THE REAL BOLTER • PART 3",
        title: "Draft Nikhil Chaudhary at No. 7 or 8",
        body: "Qualified for Australia via residency, Chaudhary already owns a Sheffield Shield 163, a 5-wicket haul, and an MCG Player-of-the-Match 66 (38).",
      },
      {
        tag: "GAME CHANGER • PART 4",
        title: "Strike Power + Genuine Leg-Spin",
        body: "Unlike pure T20 sloggers, Chaudhary gives Cummins fifth-bowler overs on wearing Day 5 pitches alongside 90+ strike-rate firepower.",
      },
    ],
    content: [
      "Whenever Australia’s lower order bogs down on Day 5, the same pub debate sparks up across the country: why not bring Mitchell Marsh back for a one-year Test swansong as a zero-pressure, lower-order wrecking ball?",
      "On white-ball form alone, it is easy to see the appeal. Marsh spent late 2026 bludgeoning T20I hundreds against England and tearing up the Big Bash. Imagine dropping that kind of clean power at No. 7 or No. 8 with a license to swing from the hip and flip a Test match in 25 balls.",
      "There is just one problem: Test cricket’s rulebook—and Marsh himself—have already closed the door.",
      "Unlike the IPL’s Impact Player rule, Test cricket doesn’t let you hide a specialist batter in the dugout to save his legs for the fourth innings. Under Law 24, substitute fielders are strictly reserved for genuine injuries sustained during the match. If a player walks off for load management, the umpires slap them with penalty time—locking them out of batting until they have served every missed minute back in the dirt.",
      "And because Marsh no longer bowls in red-ball cricket, picking him in the lower order forces Pat Cummins and Australia’s pace attack to carry an unsustainable four-bowler workload across five days. More importantly, after stepping away from Sheffield Shield cricket and opting out of the 2027 IPL, Marsh has made it clear his focus is captaining Australia toward the 2027 ODI World Cup—not chasing a red-ball encore.",
      "If Australian selectors want a genuine tactical disruptor who can walk out at 6/240 and turn a defensive grind into a 40-run blitz without breaking Test cricket’s rules, the answer is sitting right in front of them: Nikhil Chaudhary.",
      "Born in Delhi and qualified for Australia via permanent residency, Chaudhary has already made his mark in green and gold—including a Player-of-the-Match 66 off 38 balls and two wickets against England right at the MCG last month. Unlike pure white-ball mercenaries who rarely touch a red ball, Chaudhary actually has the Sheffield Shield receipts to back up the fireworks, boasting a first-class century (163) and a five-wicket haul for Tasmania.",
      "Australia’s current tail already walks back to the sheds with single-digit scores half the time. Unleashing Chaudhary at No. 7 or No. 8 forces opposing captains to push the field back immediately, gives Cummins genuine leg-spin overs on wearing Day 5 pitches, and injects the exact psychological shockwave this side needs to stop playing like the rabbit and start hunting again.",
    ],
  },
      {
    slug: "saint-davey-australian-crickets-perpetual-victim-rbt-seat-swap-sandpapergate",
    sport: "CRICKET",
    headline: "Saint Davey: How Australian Cricket’s Most Misunderstood Hero Never Seems to Catch a Break",
    summary:
      "From Cape Town ‘transparency’ to a mid-range RBT seat-swap with his kids in the back, nobody in world sport carries a heavier cross than David Warner.",
    author: "Mack Sports Editorial Desk",
    publishedAt: "Dec 27, 2026",
    readTime: "4 min read",
    leadVideoUrl: "https://youtube.com/shorts/4xv_9XC-sHA?si=ujjkB7iGaf9BfcAE",
    leadVideoTitle: "Saint Davey: Australian Cricket’s Most Misunderstood Hero?",

    slides: [
      {
        tag: "SAINT DAVEY • PART 1",
        title: "The Unsung Martyr of Australian Sport",
        body: "To hear the PR machine tell it, David Warner is a wholesome disciple of integrity who simply absorbed every bullet for his teammates while asking for nothing in return.",
      },
      {
        tag: "THE RBT RECEIPT • PART 2",
        title: "Easter Sunday, 0.104 BAC & The Seat Swap",
        body: "In August 2026, Waverley Local Court heard how Warner blew 0.104 with his children in the car on Easter Sunday—after attempting to swap seats in front of police at a Maroubra RBT.",
      },
      {
        tag: "THE COURTROOM PLEA • PART 3",
        title: "‘Think of the Commercial Damage’",
        body: "His legal team argued a criminal conviction would hurt global T20 deals. Judge Clare Farnan disagreed, handing down a conviction, $1,500 fine, and 12-month interlock order.",
      },
      {
        tag: "CAPE TOWN REVISIONISM • PART 4",
        title: "Always the Victim, Never the Architect",
        body: "Eight years after Newlands, Warner still frames his leadership ban as a botched process—proof that in Davey’s universe, accountability is always someone else’s fault.",
      },
    ],
    content: [
      "Let us take a quiet moment during the Boxing Day Test to appreciate the sheer moral fortitude of David Warner—a man who, if you listen closely enough to his media allies and speaking tour soundbites, has spent the better part of a decade being unfairly tested by a cruel, ungrateful world.",
      "Here is Davey the family man. Davey the tireless mentor. Davey the misunderstood disciple of purity who, by his own telling, simply absorbed the slings and arrows of 2018 while everyone else ducked for cover. When you examine the myth of Saint Davey, you start to wonder how one humble servant of the baggy green managed to carry so much virtue without buckling under the weight.",
      "Of course, every saint faces trials—and few trials are as misunderstood as pulling up to a random breath-testing station in Maroubra on Easter Sunday with your children in the back seat, blowing 0.104 (more than double the legal limit), and attempting to switch seats with a passenger in plain view of police.",
      "When that little episode reached Waverley Local Court in August 2026—marking Warner’s 14th traffic offence—his legal team offered a plea that perfectly captured the Davey doctrine: spare him a formal criminal conviction because the global media glare and lost T20 franchise opportunities were punishment enough.",
      "Thankfully, Judge Clare Farnan declined to canonize him on the spot, noting he would not be treated differently from any other mid-range drink driver before recording a conviction, issuing a $1,500 fine, and slapping him with a 12-month alcohol interlock order. Imagine that—facing the exact same legal consequences as an ordinary citizen after choosing to drive intoxicated with kids in the car.",
      "Yet the truly breathtaking part of the Saint Davey saga isn’t the courtroom record; it is the unshakeable conviction that Australian cricket’s leadership ban following the Cape Town ball-tampering scandal remains one of the great injustices of modern sport.",
      "Even now, Warner continues to lament how Cricket Australia’s 2018 investigation was ‘rushed and botched,’ leaning into revisionist narratives that paint the architects of one of cricket’s ugliest cheating scandals as collateral damage in an unfair system.",
      "To be fair, nobody is accusing Davey of match-fixing—we stick strictly to the public ledger here. And the public ledger is crystal clear: a central figure in a premeditated ball-tampering plot who spent years demanding his leadership ban be overturned, right up until a court had to remind him that basic personal integrity applies behind the wheel too.",
      "So the next time you hear a commentator sigh over how harshly David Warner was treated—or how cruel it was to deny him the captaincy of the national team—just remember poor little Davey. Nobody in history has ever been more unfairly held accountable for his own decisions.",
    ],
  },

  {
    slug: "epl-boxing-day-fallout-title-race-top-four-three-way-audit",
    sport: "Soccer",
    headline: "Boxing Day Premier League Fallout: Title Race Pressure, Top-Four Squeeze & The 3-Way Draw Trap",
    summary: "Festive fixture congestion exposes squad depth at the top of the Premier League table, tightens the Champions League chase, and inflates bookmaker overrounds on 1X2 match lines.",
    author: "Mack Sports Desk",
    publishedAt: "Dec 27, 2026",
    readTime: "3 min read",
    slides: [
      {
        tag: "PREMIER LEAGUE • FESTIVE RUN",
        title: "48-Hour Turnarounds Test Title Contenders",
        body: "Back-to-back festive fixtures strip away rotation luxury—punishing top-heavy squads that rely on high-press intensity every three days."
      },
      {
        tag: "TOP-FOUR SQUEEZE",
        title: "Mid-Table Ambush Games Decide January Momentum",
        body: "Away favourites priced under 1.65 during congested holiday weeks carry hidden fatigue risk against organized low-block hosts."
      },
      {
        tag: "MACK AUDIT • 1X2 MARGINS",
        title: "Why 3-Way Soccer Lines Hide Extra Bookie Juice",
        body: "Adding the Draw outcome lets retail bookmakers quietly stack 5.5% to 8.0% overround—making Mack Audit's 3-way calculator essential before kickoff."
      }
    ],
    content: [
      "The Premier League's festive sprint is where title contenders separate from pretenders. With managers forced into rapid 48-to-72-hour turnarounds between Boxing Day and New Year's fixtures, early-season tactical rhythm gives way to pure squad depth and set-piece discipline.",
      "Further down the table, the race for Champions League places remains jammed within a handful of points. Away favourites travelling on short rest frequently take heavy public money on name recognition alone, even when underlying chance creation dips in second halves.",
      "For bettors, Premier League 1X2 markets carry a built-in structural catch: unlike two-way NFL or NBA spreads, the three-way Home, Draw, and Away split allows bookmakers to tuck 5.5% to 8.0% margin across three outcomes. Plugging all three prices into the Mack Audit calculator—now supporting both AU Decimal and US American formats—exposes the true fair price before kickoff."
    ]
  },  
  {
    slug: "nfl-christmas-fallout-bills-seahawks-bears-week-17-playoff-audit",
    sport: "NFL",
    headline: "Christmas Day Shockwaves: Bills Seize AFC Control, Rams Teeter on Brink & Bears Clinch North Edge",
    summary: "Josh Allen's late strike to DJ Moore snaps Denver's home streak, Seattle pushes Matthew Stafford's Rams to elimination's edge, and Chicago survives Green Bay ahead of Week 17.",
    author: "Mack Sports Desk",
    publishedAt: "Dec 26, 2026",
    readTime: "3 min read",
    slides: [
      {
        tag: "AFC NO. 1 SEED",
        title: "Allen & Moore Break Denver's Mile High Streak",
        body: "Buffalo's 24–20 Christmas Day comeback hands Bo Nix's Broncos their first home loss and puts the Bills in pole position for the AFC's top seed."
      },
      {
        tag: "NFC ELIMINATION WATCH",
        title: "Seahawks Push Stafford & Rams to the Brink",
        body: "Seattle's 20–13 win drops Los Angeles to 8–7, leaving the preseason Super Bowl favourites facing elimination if Minnesota beats Washington."
      },
      {
        tag: "MACK AUDIT • WEEK 17",
        title: "Chicago Clinches & Watch the -110 Vig Tax",
        body: "Caleb Williams and the Bears edge Green Bay 21–19 to punch their playoff ticket—reminding bettors to strip standard -110 vig before Week 17 kicks off."
      }
    ],
    content: [
      "The NFL's Christmas Day triple-header just reshaped both conferences heading into Week 17. In Denver, Josh Allen threw for 291 yards and three touchdowns—capping a late comeback with a 46-yard go-ahead strike to a gutsy DJ Moore—as the Buffalo Bills handed the Broncos their first home defeat of the season, 24–20, to seize control of the AFC's No. 1 seed.",
      "In the NFC, the defending champion Seattle Seahawks delivered a clinical 20–13 win over the Los Angeles Rams behind Sam Darnold and Jaxon Smith-Njigba. Matthew Stafford threw two interceptions and failed on a fourth-and-1 sneak from his own 29-yard line, dropping the Rams to 8–7 and leaving Los Angeles on the verge of postseason elimination if Minnesota takes care of Washington.",
      "Earlier at Soldier Field, the Chicago Bears punched their playoff ticket with a tense 21–19 win over the Green Bay Packers behind two D'Andre Swift touchdowns, knocking Green Bay's postseason odds down to six percent ahead of a massive Week 17 NFC North showdown against Detroit. For bettors eyeing early Week 17 spreads—including Cincinnati (-7) vs. Baltimore and Dallas (-2.5) vs. the Giants—remember to run every standard -110 line through the Mack Audit calculator first to verify true break-even probability before paying retail bookmaker juice."
    ]
  },
  {
    slug: "perth-scorchers-melbourne-stars-finn-allen-optus-bounce-bbl16",
    sport: "Cricket",
    headline: "Finn Allen's Perth Homecoming, Stars' Injury Crisis & Optus Bounce: Three Angles Deciding Tonight's BBL|16 Clash",
    summary: "Former Scorcher Finn Allen returns to Optus Stadium in Stars green, Melbourne arrive without Marcus Stoinis and Todd Murphy, and Perth's 145km/h pace trio holds the key.",
    author: "Mack Sports Desk",
    publishedAt: "Dec 26, 2026",
    readTime: "3 min read",
    slides: [
      {
        tag: "BBL|16 HOMECOMING",
        title: "Finn Allen Walks Back Into Optus Fortress",
        body: "Twelve months after lifting a Big Bash trophy in Perth orange, Finn Allen returns in Melbourne Stars green fresh off scores of 68*, 51, and 114 in the ILT20."
      },
      {
        tag: "TEAM NEWS",
        title: "Stars Miss Stoinis & Test Call-Up Murphy",
        body: "Captain Marcus Stoinis remains sidelined with a hamstring strain alongside Mark Steketee, while Todd Murphy is away on MCG Boxing Day Test duty."
      },
      {
        tag: "MACK AUDIT",
        title: "Hard-Length Bounce Over Powerplay Hype",
        body: "Jhye Richardson, Lance Morris, and Mahli Beardman carry an eight-match Perth streak over Melbourne on a pitch that punishes flat-deck boundary expectations."
      }
    ],
    content: [
      "Twelve months ago, Finn Allen was lifting a Big Bash trophy at Optus Stadium in Perth orange after blasting 38 sixes across the summer. Tonight, fresh off scores of 68 not out, 51, and 114 in the ILT20, the New Zealand opener walks back into his old fortress wearing Melbourne Stars green against the exact new-ball attack he used to stand behind.",
      "While Allen gives the Stars immediate powerplay firepower, Melbourne arrive patching major structural holes. Skipper Marcus Stoinis remains sidelined with a hamstring strain alongside Mark Steketee, while Test spinner Todd Murphy is on Boxing Day duty at the MCG—leaving Glenn Maxwell, Hilton Cartwright, and English twin all-rounders Jamie and Craig Overton to carry the middle overs.",
      "Retail markets routinely price Optus Stadium night clashes for 170-plus fireworks, yet Perth's extra carry and early seam movement reward hard-length pace over blind slogging. With Jhye Richardson, Lance Morris, and Mahli Beardman fresh off dismantling Hobart for 130—and Perth holding an eight-game winning streak over Melbourne—the Scorchers' home pace depth remains the sharpest benchmark in BBL|16."
    ]
  },
  {
    slug: "australia-four-changes-boxing-day-test-mcg-new-zealand",
    sport: "Cricket",
    headline: "Four Changes, Zero Margin: Australia Hits the Panic Button for the MCG Boxing Day Test",
    summary: "Trailing New Zealand 1–0 after Adelaide, Pat Cummins and Josh Hazlewood return alongside Todd Murphy and Jake Weatherald—while Alex Carey plays through a broken finger.",
    author: "Mack Sports Desk",
    publishedAt: "Dec 26, 2026",
    readTime: "3 min read",
    slides: [
      {
        tag: "BOXING DAY TEST",
        title: "Four Axes Swing After Adelaide Shock",
        body: "Australia walks onto the Melbourne Cricket Ground on Boxing Day facing something rarely seen in modern home summers: a genuine series survival test against New Zealand."
      },
      {
        tag: "TEAM NEWS",
        title: "Cummins, Hazlewood & Murphy Return",
        body: "Skipper Pat Cummins and Josh Hazlewood return to spearhead the pace attack, while local off-spinner Todd Murphy and opener Jake Weatherald step into the XI."
      },
      {
        tag: "THE VERDICT",
        title: "Carey's Broken Finger & Black Caps History",
        body: "Alex Carey plays with a protective guard over a broken left index finger as New Zealand chases its first Test series win in Australia since 1985–86."
      }
    ],
    content: [
      "Australia walks onto the Melbourne Cricket Ground on Boxing Day facing something rarely seen in modern home summers: a genuine series survival test against New Zealand. Trailing 1–0 after a 77-run defeat in Adelaide, selectors have swung the axe with four major changes to the starting XI.",
      "Skipper Pat Cummins and Josh Hazlewood both return to spearhead the pace attack after missing Adelaide, replacing injured left-armer Mitchell Starc and seamer Michael Neser. Local off-spinner Todd Murphy gets the nod over Mitch Swepson, while 32-year-old South Australian opener Jake Weatherald beats out Sam Konstas to partner Travis Head after piling on four centuries in his last six Sheffield Shield innings.",
      "Behind the stumps, Alex Carey has been cleared to play wearing a protective guard over a broken left index finger, underlining how thin Australia's margin for error has become. With New Zealand captain Tom Latham celebrating his 100th Test and Mitchell Santner returning from a broken hand to bolster the Black Caps, day one at the MCG decides whether Australia's reset holds—or whether New Zealand edges closer to its first Test series win in Australia since 1985–86."
    ]
  },

  {
    slug: "fonua-pole-bulldogs-storm-exodus-nrl-boxing-day-power-shift",
    sport: "NRL",
    headline: "The Bulldogs' Quiet Land-Grab: Why Fonua Pole's Tigers Exit Exposes the NRL's Broken Transfer Clock",
    summary: "With Fonua Pole tipping Canterbury off on his 2028 move from Wests Tigers and Melbourne bleeding stars to Gold Coast and Souths, clubs are building rosters two years ahead of kickoff.",
    author: "Charlie V. Wilson",
    publishedAt: "Dec 26, 2026",
    readTime: "3 min read",
    slides: [
      {
        tag: "TRANSFER WIRE",
        title: "Pole Tells Concord He's Walking",
        body: "Wests Tigers middle forward Fonua Pole has informed Concord he will depart after 2027, with Canterbury-Bankstown positioned to land his signature."
      },
      {
        tag: "ROSTER SHIFT",
        title: "Bulldogs Stack While Melbourne Bleeds",
        body: "Canterbury adds Pole alongside Mohamed Alameddine as Melbourne loses Harry Grant to the Titans, Cameron Munster to Souths, and Stefano Utoikamanu to the Roosters for 2028."
      },
      {
        tag: "CHARLIE V AUDIT",
        title: "The 24-Month Lame-Duck Problem",
        body: "Locking in star spines and starting props up to two years before kickoff risks turning every current NRL season into a lame-duck farewell tour."
      }
    ],
    content: [
      "While most fans are carving up Christmas leftovers, NRL recruitment managers are already locking in 2028 packs. Wests Tigers middle forward Fonua Pole has informed Concord he will depart at the end of the 2027 season, with Canterbury-Bankstown positioned to land his signature once the cooling-off window clears.",
      "Adding a young, punchy middle forward like Pole while working through retention talks with Max King—and already welcoming strike winger Mohamed Alameddine across from Parramatta—shows Canterbury playing long-ball roster construction. Meanwhile, Melbourne's post-November 1 bleeding continues: Harry Grant is bound for the Gold Coast Titans from 2028, Cameron Munster is heading to South Sydney, and Stefano Utoikamanu is off to the Roosters.",
      "At some point, head office has to ask whether locking in star spines and starting props 14 to 24 months before they pull on the jersey helps fans—or turns every current season into a lame-duck farewell tour."
    ]
  },

{
    slug: "bbl16-boxing-day-double-header-sixers-heat-scorchers-stars",
    sport: "Cricket",
    headline: "BBL|16 Boxing Day Double-Header: Sixers Face Brisbane Heat Reality Check Before Finn Allen Invades Perth",
    summary: "Sydney's bowling attack is under the microscope against Brisbane at the SCG, while ex-Scorcher Finn Allen headlines a high-voltage night clash at Perth Stadium.",
    author: "Mack Sports Desk",
    publishedAt: "Dec 26, 2026",
    readTime: "3 min read",
    slides: [
      {
        tag: "BBL|16 PREVIEW",
        title: "Sixers Bowling Under Fire at the SCG",
        body: "Sydney Sixers host the Brisbane Heat at the SCG needing answers with the ball after Jake Fraser-McGurk's 32-ball century torched their attack."
      },
      {
        tag: "LADDER SWING",
        title: "Heat Eye Early Powerplay Damage",
        body: "Brisbane arrives in Sydney looking to exploit a Sixers attack leaking powerplay runs ahead of their New Year's Day rematch."
      },
      {
        tag: "PERTH NIGHTCAP",
        title: "Finn Allen's Explosive Return West",
        body: "Former Scorchers title winner Finn Allen returns to Perth Stadium in Melbourne Stars colours fresh off an explosive ILT20 run."
      }
    ],
    content: [
      "Once stumps are drawn at the MCG, BBL|16 takes over the Boxing Day spotlight with a prime-time double-header across Sydney and Perth. First up at the SCG, the Sydney Sixers host the Brisbane Heat desperately needing answers with the ball after Jake Fraser-McGurk's blistering 32-ball century powered the Renegades past them earlier this week.",
      "Brisbane arrives in Sydney looking to capitalise on a Sixers attack that has leaked runs in the powerplay, setting up a pivotal early-season ladder swing before the two clubs meet again on New Year's Day.",
      "Later tonight at Perth Stadium, the Perth Scorchers welcome the Melbourne Stars in a clash loaded with storyline spice. Former Scorchers title winner Finn Allen returns to his old home deck in Stars colours fresh off an explosive run in the ILT20 (68*, 51, and 114), squaring off against Perth's rising 19-year-old all-rounder Will Malajczuk and an international-grade Scorchers pace attack."
    ]
  },
  {
    slug: "cedric-doumbe-knocks-out-jake-paul-round-6-dubai-ksi-fallout",
    sport: "BOXING",
    headline: "Round 6 Again: Cédric Doumbé Flattens Jake Paul in Dubai—Before KSI Hijacks the Ring",
    videoUrl: "https://youtube.com/shorts/EgMchK4onUE?si=yVVGQfJKKBQrCGHi",

    summary: "After surviving the early rounds behind his jab, Jake Paul gassed out and walked into a crushing sixth-round left hook—only to walk back his retirement pledge minutes later.",
    author: "Mack Sports Desk",
    publishedAt: "Dec 25, 2026",
    readTime: "3 min read",
     slides: [
      {
        tag: "DUBAI SHOCK",
        title: "Doumbé Left Hook Flattens Jake Paul at 2:59 of Round 6",
        body: "After surviving the opening rounds behind his jab, Jake Paul faded in the fourth and walked into a clean left hook with one second left in Round 6."
      },
      {
        tag: "RETIREMENT U-TURN",
        title: "Paul Bins Retirement Vow Minutes After Second Straight KO Loss",
        body: "Despite promising before the bout to walk away if defeated, Paul immediately scrapped his retirement pledge before leaving Coca-Cola Arena."
      },
      {
        tag: "RING CHAOS",
        title: "KSI Storms the Canvas to Spark Post-Fight Melee in Dubai",
        body: "Longtime rival KSI jumped into the ring moments after the stoppage, triggering a chaotic face-off as MVP admits Paul's boxing future is at a crossroads."
      }
    ],

    content: [
      "In our pre-fight breakdown, we called Dubai a reality check for Jake Paul—and at 2:59 of Round 6, Cédric Doumbé delivered the receipt.",
      "For three rounds at Coca-Cola Arena, the blueprint for a Paul decision win actually looked alive. Working behind a stiff jab and leaning on his cruiserweight size, Paul out-landed the former two-time Glory kickboxing champion early while Doumbé patiently downloaded his timing.",
      "Then the exact trap we flagged snapped shut. Once Doumbé found his range in the fourth and started walking Paul down, the American's gas tank emptied fast. Repeated clinches drew loud boos from the Dubai crowd until the final ten seconds of the sixth, when Doumbé detonated a clean left hook flush on Paul's jaw—dropping him flat for his second consecutive sixth-round stoppage loss in twelve months.",
      "Paul was transported to a local hospital as a precaution alongside fiancée Jutta Leerdam, where he quickly posted a joking recovery clip. Before leaving the ring, however, he had already binned his pre-fight vow to retire if he lost—sparking a chaotic ring invasion and face-off with longtime rival KSI as MVP co-founder Nakisa Bidarian admitted Paul's boxing future is now at a genuine crossroads.",
      "Meanwhile, Doumbé—who revealed afterward he fought with an injured left shoulder—proved real championship striking pedigree travels across codes, leaving Paul with zero margin left against legitimate strikers."
    ]
  },
  {
    slug: "josh-hannay-titans-mentality-test-harry-grant-reece-walsh-2029",
    sport: "NRL",
    headline: "The Josh Hannay Test: Why Harry Grant Alone Won't Fix Gold Coast's Mentality Before 2029",
    summary:
      "Landing Harry Grant for 2028 gave Parkwood instant credibility, but a marquee spine player can't rewire a locker room's defensive standards overnight if Josh Hannay hasn't already built them in 2027.",
    author: "Mack Sports Desk",
    publishedAt: "Dec 25, 2026",
    readTime: "3 min read",
    slides: [
      {
        tag: "THE COACHING CLOCK",
        title: "Josh Hannay Is on the Clock in 2027",
        body: "Hannay arrived on huge hype, but 2027 is where he has to prove he can forge hard-edged standards before Harry Grant ever puts on a Titans jersey."
      },
      {
        tag: "THE SILVER BULLET MYTH",
        title: "Superstars Amplify Culture—They Don't Invent It",
        body: "History across the NRL shows a marquee signing cannot paper over soft defensive reads or a fragile locker-room mentality."
      },
      {
        tag: "THE WALSH EQUATION",
        title: "Why Reece Walsh Will Watch 2027 Closely",
        body: "If Gold Coast still leaks soft tries in 2027, pitching Reece Walsh on a 2029 switch becomes a much harder sell."
      },
      {
        tag: "THE SYDNEY SHADOW",
        title: "Stumble on the Coast, and Belmore Circles",
        body: "Every defensive lapse at Parkwood only strengthens the case for proven systems like Gus Gould's Bulldogs when 2029 talks heat up."
      }
    ],
    content: [
      "Signing Harry Grant for 2028 was the exact headline the Gold Coast Titans needed to prove they can swing heavyweight punches in the NRL player market.",
      "Now comes the harder question that every rugby league panel will eventually ask once the dust settles: if Josh Hannay cannot get his current roster defending with ruthless, finals-calibre discipline in 2027, why does anyone assume Grant's arrival in 2028 automatically turns Parkwood into a premiership machine?",
      "For years, the Titans have fallen into the trap of treating marquee recruitment as a silver bullet. Yet across two decades of NRL history, superstar spine players do not invent a club's defensive culture from scratch—they amplify whatever standards already exist inside the four walls.",
      "Hannay arrived at the Gold Coast carrying huge coaching wraps and immediately oversaw a major roster reset to clean up the club's salary cap and defensive leaks. That puts the accountability clock squarely on 2027. Before Grant takes a single snap out of dummy-half at Robina, Hannay has 24 rounds to prove he can get his current forward pack winning the ruck, scrambling on their own try-line, and closing out tight games.",
      "Those next ten months also directly shape the 2029 Reece Walsh chessboard. If Gold Coast looks organized, tough, and structurally sound under Hannay across 2027, then adding Grant in 2028 creates an irresistible platform to pitch Walsh when rival clubs can formally enter talks on November 1, 2028.",
      "If Parkwood stumbles again, however, the narrative flips overnight. A superstar fullback weighing up life after Red Hill will look straight past coastal lifestyle pitches toward proven, battle-hardened systems—opening the door wide for heavyweights like Phil Gould and the Canterbury Bulldogs to dominate the conversation."
    ]
  },
   {
    slug: "sydney-swans-pullman-civil-claim-defamation-concerns-notices",
    sport: "AFL",
    headline: "Pullman Hotel Claims vs. Concerns Notices: Inside the Sydney Swans Legal Standoff",
    summary: "As civil allegations stemming from the Pullman Hotel matter collide with defamation Concerns Notices led by Sue Chrysanthou SC, the battle off the field is moving faster than anything on the SCG turf.",
    author: "Mack Sports Desk",
    publishedAt: "Dec 24, 2026",
    readTime: "4 min read",
      series: {
      name: "AFL Off-Field Legal Watch",
      items: [
        {
          part: "PART 1",
          slug: "sydney-swans-pullman-civil-claim-defamation-concerns-notices",
          title: "The Pullman Civil Claims & Defamation Pushback",
          status: "NEXT",
        },
        {
          part: "PART 2",
          slug: "courtroom-cost-asymmetry-afl-defamation-war-chests-sydney",
          title: "The Cost Asymmetry Behind Modern Defamation Threats",
          status: "NEXT",
        },
      ],
    },

    slides: [
      {
        tag: "THE FLASHPOINT",
        title: "Civil Claims Meet Legal Pushback",
        body: "Allegations tied to the Pullman Hotel civil proceedings have triggered an aggressive wave of defamation Concerns Notices.",
      },
      {
        tag: "THE HEAVY HITTER",
        title: "Sue Chrysanthou SC Enters",
        body: "Bringing in one of Australia's premier defamation silks signals an immediate effort to shut down public commentary.",
      },
      {
        tag: "THE REALITY",
        title: "Two Tracks, Different Rules",
        body: "Civil liability claims and defamation threats operate on entirely separate legal clocks—and very different budgets.",
      },
    ],
    content: [
      "Long before a ball is bounced in the 2027 AFL premiership season, the sharpest contest involving Sydney football figures is playing out through formal legal correspondence rather than match-day tactics.",
      "Civil proceedings connected to alleged events at the Pullman Hotel have placed intense scrutiny on how clubs, players, and associates manage reputational risk once private disputes enter the public domain.",
      "Rather than waiting for civil discovery or courtroom cross-examination to unfold slowly, the immediate response from named parties has been the deployment of formal defamation Concerns Notices—spearheaded by high-profile defamation barrister Sue Chrysanthou SC.",
      "In Australian media law, a Concerns Notice is the mandatory statutory warning shot before a defamation writ is filed. It puts publishers, commentators, and everyday social media users on a strict 28-day clock to retract, apologize, or prepare for Supreme or Federal Court litigation.",
      "For AFL fans watching from the outer, the clash creates an unusual standoff: on one track sits a civil claim testing disputed facts and accountability; on the other sits a reputational counter-offensive aimed at freezing public discussion before a judge ever rules on the underlying evidence.",
      "Whether those notices remain strategic deterrents or escalate into full-blown defamation trials will dictate how much the public ever hears about the Pullman Hotel dispute.",
    ],
  },
  {
    slug: "boxing-day-test-2026-mcg-pitch-todd-murphy-australia-nz",
    sport: "Cricket",
    headline: "6 Millimetres of Grass: Why the MCG Pitch Will Decide Todd Murphy's Boxing Day Gamble",
    summary: "With Mitchell Starc ruled out and MCG curator Matt Page trimming the turf back to a five-day recipe, Australia's Boxing Day selection against New Zealand hinges on whether spin even gets into the game.",
    author: "Mack Sports Desk",
    publishedAt: "Dec 24, 2026",
    readTime: "3 min read",
    slides: [
      {
        tag: "THE MCG SURFACE",
        title: "6–8mm of Grass Changes Everything",
        body: "Curator Matt Page has trimmed the MCG deck back from last summer's 10mm green top to ensure a five-day contest against New Zealand—giving batters early hope before wear arrives late."
      },
      {
        tag: "SELECTION CALL",
        title: "Todd Murphy Enters the Spotlight",
        body: "With Matthew Kuhnemann sidelined by a hamstring injury and Nathan Lyon left out of the Boxing Day mix, Victorian off-spinner Todd Murphy faces a massive home test against New Zealand's left-handers."
      },
      {
        tag: "PACE ROTATION",
        title: "Life Without Mitchell Starc",
        body: "Mitchell Starc's hamstring injury forces Pat Cummins, Josh Hazlewood, and Scott Boland to carry the heavy new-ball workload on a surface designed to reward patience over pure seam."
      }
    ],
    content: [
      "Every Boxing Day Test at the Melbourne Cricket Ground comes down to a handful of millimetres before a single ball is bowled. Ahead of Saturday's third Test between Australia and New Zealand, MCG head curator Matt Page has trimmed the pitch grass back to a 6–8mm window—deliberately dialing back last summer's 10mm seam-heavy surface to guarantee a genuine five-day contest in front of 85,000 fans.",
      "For Pat Cummins and the Australian selectors, that turf call carries huge tactical consequences. With Mitchell Starc ruled out due to a hamstring strain and Matthew Kuhnemann also sidelined, Victorian off-spinner Todd Murphy has been drafted into the squad while veteran Nathan Lyon watches from the outside.",
      "On paper, Murphy's off-spin matches up neatly against a New Zealand top order stacked with left-handers. In practice, a traditional 6–8mm MCG pitch rarely breaks open until late on Day 3 or Day 4—meaning Australia's pace battery of Cummins, Josh Hazlewood, and Scott Boland will have to do the early heavy lifting without Starc's left-arm angle.",
      "New Zealand arrives in Melbourne knowing a disciplined first-innings total can put real pressure on an Australian lineup managing fitness clouds over Alex Carey and Matt Renshaw. If the MCG surface plays true early as planned, Boxing Day won't be decided by a two-day shootout—it will test which bowling attack has the stamina to crack open Day 4."
    ]
  },
  {
    slug: "reece-walsh-gold-coast-titans-2029-exit-angle-harry-grant-domino",
    sport: "NRL",
    headline: "The 2029 Domino: Why Harry Grant's Gold Coast Move Puts the Titans in the Box Seat for Reece Walsh",
    summary:
      "Harry Grant's $6 million switch to Parkwood from 2028 didn't just beat the Broncos to the punch—it quietly builds the exact roster and lifestyle pitch the Gold Coast needs when Reece Walsh hits the open market.",
    author: "Mack Sports Desk",
    publishedAt: "Dec 23, 2026",
    readTime: "3 min read",
    slides: [
      {
        tag: "THE 2028 SHOCKWAVE",
        title: "Harry Grant Flips the QLD Arms Race",
        body: "Grant's four-year switch to the Gold Coast Titans from 2028 didn't just beat Brisbane to a signature—it set up the ultimate 2029 ambush."
      },
      {
        tag: "THE NOV 1 DEADLINE",
        title: "Rival Clubs Circle Red Hill in 2028",
        body: "Reece Walsh is locked in at Brisbane until the end of 2029, meaning rival clubs can formally table offers from November 1, 2028."
      },
      {
        tag: "THE PARKWOOD PITCH",
        title: "Josh Hannay, Tino & Star Ownership",
        body: "With Josh Hannay coaching, Grant running the ruck, and Matty Johns plus Gorden Tallis in ownership, Parkwood is no longer a gamble."
      },
      {
        tag: "THE BRISBANE TAX",
        title: "Fishbowl Scrutiny vs. Coastal Reset",
        body: "Every viral clip turns up the Red Hill heat, while Red Hill's cap squeeze gives the Titans a clean shot at bringing a Nerang junior home."
      }
    ],
    content: [
      "When Harry Grant signed on to join the Gold Coast Titans from 2028 on a four-year deal, the immediate headline was simple: the Titans finally beat Brisbane in a heavyweight recruitment battle.",
      "Look two years further down the calendar, and the real shockwave is aimed straight at Red Hill. Reece Walsh is locked in at the Broncos through the end of 2029, meaning rival clubs can formally table offers from November 1, 2028—right as Grant finishes his first season steering the Gold Coast spine alongside Tino Fa'asuamaleaui.",
      "For years, pitching a marquee Brisbane player on moving down the M1 meant asking them to take a gamble on a rebuild. With Josh Hannay at the helm, Grant running the ruck, and Matthew Johns and Gorden Tallis now embedded in the club's ownership structure, the Titans no longer look like an outpost—they look like an ambush.",
      "Watch how the rugby league media ecosystem already frames it. Every time Walsh is caught in an off-field flashpoint—from the May 2025 boxing-glove clip to the September bathroom video and last weekend's Ormeau servo scuffle—the Brisbane fishbowl turns up the heat to a boil. Meanwhile, Fox League's panel banter, led by Matty Johns' trademark tongue-in-cheek 'God-King' routine whenever Walsh's superstar aura comes up, highlights the exact tension: Walsh is box-office everywhere, yet Brisbane carries a scrutiny tax no other Queensland club can match.",
      "Then there is the salary cap reality at Red Hill. Brisbane has been exploring ways to extend Walsh well beyond 2029 on a deal north of $1.5 million a season under the rising cap, while also balancing spine and forward-pack retention. If the Broncos hit a cap squeeze—or if Walsh decides after seven seasons under the Red Hill microscope that a coastal reset makes sense—Gold Coast sits 45 minutes down the highway with a Nerang junior background, an Origin-calibre spine, and the exact commercial stage to let him operate without daily Brisbane back-page saturation.",
      "Brisbane still holds all the cards for the next three seasons, and Walsh has repeatedly stated his commitment to bringing silverware back to Red Hill. But by landing Harry Grant for 2028, the Gold Coast Titans didn't just buy a hooker—they bought credibility for the biggest open-market sweepstakes of 2029."
    ]
  },

  {
    slug: 'reece-walsh-three-viral-clips-19-months-pattern',
    sport: 'NRL',
    headline: 'Three Viral Clips in 19 Months: Inside Reece Walsh’s Repeat Cycle of Chaos and Damage Control',
    summary: 'From the May 2025 boxing-glove punch to the September toilet-bowl clip and the Ormeau servo scuffle, every Walsh headline follows the exact same script.',
    author: 'Mack Sports Desk',
    publishedAt: 'Dec 22, 2026',
    readTime: '3 min read',
    slides: [
      {
        tag: 'INCIDENT 1 • MAY 2025',
        title: 'The Boxing Glove Punch & Morning TV Apology',
        body: 'In May 2025, Walsh uploaded a TikTok punching a mate in the head with a boxing glove—then appeared on breakfast television days later admitting "it’s not a good look."'
      },
      {
        tag: 'INCIDENT 2 • SEPT 2025',
        title: 'The Toilet-Bowl Clip & Club Damage Control',
        body: 'Four months later, Walsh filmed himself drinking water from a toilet bowl as a "recovery method," forcing Brisbane into another round of official damage control.'
      },
      {
        tag: 'INCIDENT 3 • DEC 2026',
        title: 'Ormeau Servo Scuffle & The "Victim" Spin',
        body: 'Fifteen months on, Walsh is back under NRL Integrity Unit scrutiny after an altercation at an Ormeau service station—while supporters rush to cast him as a helpless bystander.'
      },
      {
        tag: 'THE VERDICT',
        title: 'Bad Luck or Main-Character Habit?',
        body: 'Living in the Brisbane fishbowl brings constant cameras, but three self-inflicted or avoidable viral storms in 19 months raises a blunt question about discipline ahead of 2027.'
      }
    ],
    content: [
      'When an elite NRL superstar ends up in a viral off-field video once, you can chalk it up to bad luck and a world full of smartphone cameras. When the exact same cycle repeats three times in 19 months, it stops looking like coincidence.',
      'Rewind to May 2025. Reece Walsh filmed and uploaded a TikTok clip punching a mate in the head with a boxing glove. Within days, the contrite media tour followed—Walsh telling breakfast television that "obviously, it’s not a good look" and insisting he did not condone violence.',
      'Four months later, in September 2025, the cameras were rolling again. This time it was a Snapchat clip showing Walsh drinking water out of a toilet bowl as a supposed "muscle recovery method," triggering another round of Brisbane Broncos damage control dismissing it as a "poor attempt at humour."',
      'Now fast-forward to December 19, 2026, at an Ormeau service station. Once again, footage of Walsh in a heated scuffle dominates rugby league headlines, draws Queensland Police and NRL Integrity Unit scrutiny, and immediately splits fans into familiar camps.',
      'Every chapter follows the identical rhythm: a provocative or reckless moment caught on camera, instant viral oxygen, and a swift pivot into damage control or victimhood. Whether Walsh thrives on the theatre or simply refuses to step out of the spotlight, Brisbane’s 2027 premiership window may depend on whether he finally breaks the loop.'
    ]
  },

  {
    slug: 'khawaja-cummins-lyon-hidden-checkmate-boxing-day',
    sport: 'Cricket',
    headline: 'The Hidden Checkmate: How Usman Khawaja Forced a Cricket Australia Reset Without Saying Another Word',
    summary: 'Pat Cummins publicly brushed off Usman Khawaja’s Cape Town claims as "utter nonsense." Weeks later, Nathan Lyon is frozen out of the Boxing Day Test while Todd Murphy gets the call.',
    author: 'Mack Sports Desk',
    publishedAt: 'Dec 22, 2026',
    readTime: '3 min read',
    slides: [
      {
        tag: 'THE PUBLIC BRUSH-OFF',
        title: 'Cummins Calls Book "Utter Nonsense"',
        body: 'When Usman Khawaja challenged the official Sandpapergate narrative in his autobiography, Pat Cummins shut it down fast—calling the claims "utter nonsense" and "not a priority" for a team preaching a clean culture.'
      },
      {
        tag: 'THE DUBAI MINTS LEAK',
        title: 'Nathan Lyon Unmasked in Nov 27 Reports',
        body: 'Then came the November 27 bombshell: reports unmasked Nathan Lyon as the senior player who allegedly floated fetching mints in Dubai in October 2018—just six months after Cape Town—before Tim Paine and Travis Head killed the idea.'
      },
      {
        tag: 'THE SILENT AXING',
        title: 'Dropped for NZ & Snubbed for Boxing Day',
        body: 'Publicly, Cricket Australia stood by its "clean culture" line. Behind closed doors, Lyon was immediately dropped for the New Zealand series—and passed over again for the Boxing Day Test at the MCG.'
      },
      {
        tag: 'THE ULTIMATE RECEIPT',
        title: 'Todd Murphy Flown In Over Lyon',
        body: 'Even with two frontline spinners injured and Australia staring down a defeat in Adelaide, selectors flew in Todd Murphy instead of recalling Lyon. Cummins won the press conference, but Khawaja got the cultural reset.'
      }
    ],
    content: [
      'In Australian sport, the scoreboard rarely tells the whole truth—and the press conference almost never does.',
      'When Usman Khawaja released his autobiography earlier this summer and questioned the neat, packaged narrative around Cape Town and team culture, Test captain Pat Cummins went straight into damage-control mode. Cummins defended the squad’s "clean culture" and publicly brushed Khawaja’s book aside as "utter nonsense" and "not a priority."',
      'On the surface, it looked like the establishment had closed ranks and left Khawaja on an island. Then the November 27 reports dropped.',
      'Those reports unmasked Nathan Lyon as the senior player who allegedly suggested fetching mints during the October 2018 Test in Dubai—barely six months after the Sandpapergate fallout—before then-skipper Tim Paine and Travis Head shut the conversation down on the spot.',
      'Watch what happened next—not what was said into a microphone, but what happened on the team sheet. Lyon was immediately axed for the New Zealand Test series. And when Australia suffered two spinner injuries and a bruising loss in Adelaide ahead of the Boxing Day Test at the MCG, selectors still refused to pick up the phone—flying in Todd Murphy instead.',
      'Cummins kept the podium talking points tidy. Cricket Australia avoided a public apology. Yet by forcing the truth into the daylight, Khawaja triggered the exact quiet accountability he was asking for all along.'
    ]
  },

    {
    slug: 'sydney-sixers-bbl16-illusion-exposed-renegades-scg',
    sport: 'Cricket',
    headline: 'Smoke and Mirrors at the SCG: Why the Sydney Sixers Are Playing Lose-First Cricket in BBL|16',
    summary: 'Even in their lone BBL|16 win over Brisbane, the Sixers looked porous with the ball. Tonight at the SCG, Jake Fraser-McGurk’s 136 off 50 exposed a side relying on miracle batting to paper over real cracks.',
    author: 'Mack Sports Desk',
    publishedAt: 'Dec 22, 2026',
    readTime: '3 min read',
    slides: [
      {
        tag: 'THE SCG REALITY CHECK',
        title: '228/9 Conceded After Winning the Toss',
        body: 'Moises Henriques’ side won the toss at the SCG, chose to bowl first—and watched Jake Fraser-McGurk smash 136 off 50 balls (11 sixes) as the Renegades piled on 228/9 to win by 25 runs.'
      },
      {
        tag: 'EVEN THE WIN FELT SHAKY',
        title: 'One Win in Three—And Nobody Was Convinced',
        body: 'Their sole BBL|16 victory at the Gabba took a 94* from Josh Philippe and an 18-ball 55 from Jack Edwards to mask a bowling unit leaking boundaries every second over.'
      },
      {
        tag: 'DERBY CHOKE REPEATED',
        title: 'From 128/4 vs Thunder to 1–2 at Home',
        body: 'After collapsing from 128/4 against the Thunder on December 19 and conceding 228 tonight at home, the Sixers are leaning on individual heroics instead of repeatable winning cricket.'
      },
      {
        tag: 'CHRISTMAS DAY TEST',
        title: 'Heat Rematch on Dec 25 Leaves Zero Margin',
        body: 'With the Brisbane Heat arriving at the SCG on December 25, Sydney’s attack has 72 hours to find control—or risk watching their finals runway vanish before New Year’s.'
      }
    ],
    content: [
      'In T20 cricket, there is a massive difference between banking two competition points and actually playing winning cricket—and three games into BBL|16, the Sydney Sixers are living proof.',
      'Even when the Sixers opened their campaign with a 56-run win over the Brisbane Heat at the Gabba, few neutrals walked away convinced they were watching a title contender. It took an unbeaten 94 from Josh Philippe and an outrageous 18-ball 55 plus three wickets from Jack Edwards to paper over an attack that looked vulnerable whenever batters stood still and swung.',
      'Four days later in the Sydney Smash, the cracks widened—Sydney slumped from 128/4 to 163/7 to hand the Thunder a five-run DLS victory. Tonight at the SCG against the Melbourne Renegades, the illusion snapped completely.',
      'Winning the toss and electing to bowl on their home turf, the Sixers watched Jake Fraser-McGurk tee off for 136 off just 50 deliveries—12 fours and 11 sixes—as Melbourne posted a monstrous 228/9. Oliver Davies swung hard for 56 off 23 in reply, but chasing 229 every night is a survival strategy, not a game plan.',
      'Now sitting at 1–2 ahead of their Boxing Day rematch with the Heat at the SCG, the Sixers face an uncomfortable truth: until their bowling group learns to squeeze an innings without needing a batting miracle, even their wins will look borrowed.'
    ]
  },
  {
    slug: 'rams-survive-cowboys-30-23-week-15-recap',
    sport: 'NFL',
    headline: 'Rams Rally Past Cowboys 30–23 Behind Blake Corum’s 150-Yard Ground Assault',
    summary: 'Los Angeles erases a halftime deficit with 16 unanswered third-quarter points to hold off Dak Prescott and Dallas at SoFi Stadium.',
    author: 'Mack Sports Desk',
    publishedAt: 'Dec 21, 2026',
    readTime: '2 min read',
    slides: [
      { tag: 'NFL FINAL', title: 'Rams 30, Cowboys 23', body: 'Los Angeles survives a late Dallas push at SoFi Stadium to lock down a crucial NFC win.' },
      { tag: 'TURNING POINT', title: '16 Unanswered in the Third', body: 'Trailing 13–7 at the break, a massive strip-sack flipped momentum as the Rams seized control.' },
      { tag: 'GROUND GAME', title: 'Blake Corum Dominates: 150 Yards', body: 'Corum pounded out 150 rushing yards and a touchdown on 27 carries to bleed out the final two minutes.' },
    ],
    content: [
      'The Los Angeles Rams survived a tense fourth-quarter finish to defeat the Dallas Cowboys 30–23 at SoFi Stadium, leaning on a dominant ground attack and a third-quarter defensive surge.',
      'Dallas led 13–7 at halftime behind two Dak Prescott rushing touchdowns, but Los Angeles flipped the script immediately after the break with 16 unanswered points—sparked by a strip-sack recovered by Trent McDuffie.',
      'Running back Blake Corum carried the Rams offense with 150 rushing yards and a score on 27 carries, while Matthew Stafford connected with Konata Mumpfield for a 3-yard fourth-quarter touchdown to cushion the lead.',
      'Prescott added a third rushing touchdown and Brandon Aubrey drilled a 48-yard field goal with 4:02 remaining to pull Dallas within seven, but Corum and the Rams offense converted on third down to run out the clock.',
    ],
  },
    {
    slug: 'reece-walsh-ormeau-servo-footage-instigator-or-victim',
    sport: 'NRL',
    headline: 'Opinion: Look Closer at the Reece Walsh Servo Footage—Is This the Classic NRL Penalty Bait?',
    summary: 'While social media rushes to paint the Broncos fullback as an innocent bystander at Ormeau, a closer look at the personal-space pressure tells a very different story.',
    author: 'Mack Sports Desk',
    publishedAt: 'Dec 21, 2026',
    readTime: '3 min read',
    slides: [
      { tag: 'NRL ANALYSIS', title: 'Look Closer at the Ormeau Footage', body: 'Social feeds are rushing to paint Reece Walsh as the victim—but the body language tells a familiar rugby league story.' },
      { tag: 'THE NRL PLAYBOOK', title: 'Crowd the Space, Draw the Shove', body: 'Every NRL fan knows the melee tactic: step right into an opponent’s face, apply pressure, and wait for the retaliatory push.' },
      { tag: 'THE VERDICT', title: 'Stop Buying the Victim Narrative', body: 'When someone steps into your personal space at a servo, pushing back is a natural reaction—yet the heavier retaliation followed.' },
    ],
    content: [
      'The internet has wasted zero time crowning Brisbane Broncos superstar Reece Walsh the victim following the viral service station confrontation in Ormeau on the northern Gold Coast. At first glance, the clip shows a member of the public shoving Walsh before the Broncos fullback fires back with a heavy push of his own—and the social media sympathy machine immediately went into overdrive.',
      'Look closer at the mechanics of what happened before that first shove, because every diehard rugby league fan has seen this exact routine play out on an NRL field a dozen times.',
      'Whenever a melee or push-and-shove erupts during a match, Walsh is rarely far from the middle of it. The textbook NRL dark art is simple: identify an opponent running hot on adrenaline, walk straight into their personal space, get forehead-to-forehead without throwing a strike, and apply just enough pressure until they snap and shove you away to draw the penalty.',
      'Watch the Ormeau forecourt footage again through that lens. Walsh steps deliberately into the man’s personal space, crowding him face-to-face until the man reacts by shoving Walsh back to clear his own space—a basic reflex when someone walks right up into your face.',
      'What followed was a far heavier physical retaliation from an elite professional athlete, yet the public narrative has already been spun into a familiar "poor me" storyline while Queensland Police continue their inquiries. Before everyone blindly accepts the victim angle, fans should pay closer attention to who closed the distance first.',
    ],
  },
  {
    slug: 'cameron-vs-mayer-2-christmas-day-boxing-breakdown',
    sport: 'Combat',
    headline: 'Chantelle Cameron vs. Mikaela Mayer II: Why Christmas Day Rematch Steals the Holiday Card',
    summary: 'With Paul vs. Doumbé grabbing casual headlines in Dubai, Chantelle Cameron and Mikaela Mayer collide on December 25 in a technical war with real legacy stakes.',
    author: 'Mack Sports Desk',
    publishedAt: 'Dec 22, 2026',
    readTime: '3 min read',
    slides: [
      { tag: 'BOXING PREVIEW', title: 'The Real Fight of Christmas Week', body: 'While casuals watch Dubai on Christmas Eve, Cameron vs. Mayer II delivers pure championship skill 24 hours later.' },
      { tag: 'TACTICAL KEY', title: 'Range vs. Relentless Pressure', body: 'Mayer needs clean jabs early to stop Cameron from turning this into a brutal phone-booth war.' },
      { tag: 'THE VERDICT', title: 'Razor-Thin Scorecards Incoming', body: 'Expect high-volume body work and a genuine Fight of the Year contender to close out 2026.' }
    ],
    content: [
      'While casual fight fans have their eyes locked on Jake Paul and Cédric Doumbé in Dubai on Christmas Eve, purists know the sharpest boxing match of the holiday week lands 24 hours later on December 25.',
      'Chantelle Cameron and Mikaela Mayer bring zero wasted motion into the ring. Both fighters thrive on high-volume pressure, body work, and championship-round conditioning.',
      'In the rematch, the tactical battle comes down to range control early. Mayer’s jab and clean counters can bank early rounds if she keeps Cameron from turning the fight into a phone-booth brawl.',
      'However, Cameron’s relentless forward pace and physical strength late in fights have broken elite opponents before. Expect razor-thin scorecards and a genuine Fight of the Year contender to close out 2026.'
    ]
  },
  {
    slug: 'broncos-offseason-discipline-spotlight-walsh-fallout',
    sport: 'NRL',
    headline: 'Inside Red Hill: Why the Broncos Offseason Discipline Will Decide Their 2027 Window',
    summary: 'Brisbane has the most explosive spine in the NRL, but every viral offseason clip puts fresh scrutiny on whether the Broncos can handle big-club pressure.',
    author: 'Mack Sports Desk',
    publishedAt: 'Dec 22, 2026',
    readTime: '3 min read',
    slides: [
      { tag: 'NRL INSIDER', title: 'The Red Hill Fishbowl Reality', body: 'Playing for Brisbane means every servo stop and night out is filmed and dissected within minutes.' },
      { tag: 'THE ROSTER', title: 'Unmatched Speed, Thin Margin', body: 'Few teams can live with Brisbane’s spine in transition, making composure their only real threat.' },
      { tag: 'THE MESSAGE', title: 'Own the Space, Ignore the Bait', body: 'Premierships in Queensland are won by cutting out distractions long before Round 1 kicks off.' }
    ],
    content: [
      'Playing for the Brisbane Broncos comes with a fishbowl reality that no Sydney club truly matches. Every trip to the servo, every night out, and every training session is filmed and dissected within minutes.',
      'On paper, Brisbane’s roster has the speed and firepower to dominate the 2027 NRL season from Round 1. Few teams can live with their transition game when their spine clicks.',
      'Yet premierships are rarely lost on talent in Queensland—they are lost through distraction and lapses in composure when the pressure ramps up.',
      'For Brisbane’s leadership group, the message heading into January is simple: own the space, ignore the bait, and let the football do the talking when the trials kick off.'
    ]
  },
  {
    slug: 'nfl-week-16-playoff-picture-rams-surge-cowboys-crossroads',
    sport: 'NFL',
    headline: 'NFL Playoff Picture: Rams Surge Into Contention as Cowboys Face Harsh Offseason Questions',
    summary: 'Los Angeles proved physical ground-and-pound football still travels in December, while Dallas’s second-half collapse exposes familiar flaws.',
    author: 'Mack Sports Desk',
    publishedAt: 'Dec 22, 2026',
    readTime: '3 min read',
    slides: [
      { tag: 'NFL REPORT', title: 'December Football Belongs to LA', body: 'Blake Corum’s 150-yard rushing assault proved the Rams can win ugly in the trenches.' },
      { tag: 'DALLAS COLLAPSE', title: 'Same Script for the Cowboys', body: 'Giving up 16 unanswered third-quarter points highlights familiar depth and execution cracks.' },
      { tag: 'PLAYOFF WATCH', title: 'Nobody Wants to Host LA', body: 'With the postseason bracket tightening, Los Angeles looks like the ultimate wildcard spoiler.' }
    ],
    content: [
      'December football separates contenders from pretenders, and Los Angeles delivered a clear statement with its 30–23 comeback win over Dallas.',
      'Behind Blake Corum’s 150-yard rushing performance and 16 unanswered third-quarter points, the Rams showed they can win ugly in the trenches when passing lanes tighten up.',
      'For Dallas, the script felt painfully familiar. Leading at halftime before watching the game slip away in the third quarter raises serious questions about defensive depth and situational execution.',
      'With only weeks left before the postseason bracket locks in, Los Angeles looks like a dangerous wildcard matchup nobody wants to host.'
    ]
  },
   {
    slug: "jake-paul-vs-cedric-doumbe-prediction-dubai",
    sport: "BOXING",
    headline: "Jake Paul vs. Cédric Doumbé Prediction: Redemption or Reality Check in Dubai?",
    summary: "After surviving late rounds before suffering a broken jaw against Anthony Joshua, Jake Paul returns on Christmas Eve against former Glory kickboxing champ Cédric Doumbé.",
    author: "Mack Sports Desk",
    publishedAt: "Dec 21, 2026",
    readTime: "3 min read",
    slides: [
      {
        tag: "THE REALITY CHECK",
        title: "Jake Paul Learned the Hard Way",
        body: "Stepping in with unified heavyweight champion Anthony Joshua exposed the gap between crossover boxing and the elite tier."
      },
      {
        tag: "THE STAKES",
        title: "Redemption in Dubai vs. Doumbé",
        body: "December 24 at Coca-Cola Arena brings another huge payday and a natural size edge for Paul—but real danger if dragged into deep waters."
      },
      {
        tag: "OFFICIAL VERDICT",
        title: "Stick Behind the Jab for a Late KO",
        body: "If Paul carries hesitation from AJ, he lacks the pure boxing class to survive a firefight. Pick: Jake Paul by late KO with caution."
      }
    ],
    content: [
      "When Jake Paul stepped into the ring with former unified heavyweight world champion Anthony Joshua, he crossed a line he was not built to survive. Credit where it is due—he had the courage to take the walk. But once Joshua closed the distance, the gap between a crossover star and the heavyweight elite was exposed, with Paul spending the later rounds on his bike before being stopped with a broken jaw.",
      "Now, Paul returns on December 24 at Coca-Cola Arena in Dubai (Christmas Day morning in Australia) against former Glory kickboxing champion Cédric Doumbé. On paper, it is redemption by Jake Paul standards—and another lucrative spectacle where Paul holds a clear natural size advantage at cruiserweight.",
      "The danger is psychological. If Paul carries any mental scars or hesitation from the Joshua beating and Doumbé forces a real firefight, Paul does not have the defensive polish or ring IQ to swing a tough war back in his favor.",
      "His cleanest path to victory is disciplined distance: dancing behind the jab, banking early rounds on points, and waiting for Doumbé to fade before looking for a late stoppage. Even with some hesitation, the official Mack Sports call is Jake Paul by late knockout."
    ]
  },
];
