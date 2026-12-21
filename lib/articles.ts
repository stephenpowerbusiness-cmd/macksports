export interface Article {
  slug: string;
  sport: 'Combat' | 'NFL' | 'NRL' | 'Cricket' | 'NBA';
  headline: string;
  summary: string;
  author: string;
  publishedAt: string;
  readTime: string;
  slides: { tag: string; title: string; body: string }[];
  content: string[];
}

export const ARTICLES: Article[] = [
  {
    slug: 'jake-paul-vs-cedric-doumbe-prediction-dubai',
    sport: 'Combat',
    headline: 'Jake Paul vs. Cédric Doumbé Prediction: Redemption or Reality Check in Dubai?',
    summary: 'After surviving late rounds before suffering a broken jaw against Anthony Joshua, Jake Paul returns on Christmas Eve against former Glory kickboxing champ Cédric Doumbé.',
    author: 'Mack Sports Desk',
    publishedAt: 'Dec 21, 2026',
    readTime: '3 min read',
    slides: [
      { tag: 'THE REALITY CHECK', title: 'Jake Paul Learned the Hard Way', body: 'Stepping in with unified heavyweight champion Anthony Joshua exposed the gap between crossover boxing and the elite tier.' },
      { tag: 'THE STAKES', title: 'Redemption in Dubai vs. Doumbé', body: 'December 24 at Coca-Cola Arena brings another huge payday and a natural size edge for Paul—but real danger if dragged into deep waters.' },
      { tag: 'OFFICIAL VERDICT', title: 'Stick Behind the Jab for a Late KO', body: 'If Paul carries hesitation from AJ, he lacks the pure boxing class to survive a firefight. Pick: Jake Paul by late KO with caution.' },
    ],
    content: [
      'When Jake Paul stepped into the ring with former unified heavyweight world champion Anthony Joshua, he crossed a line he was not built to survive. Credit where it is due—he had the courage to take the walk. But once Joshua closed the distance, the gap between a crossover star and the heavyweight elite was exposed, with Paul spending the later rounds on his bike before being stopped with a broken jaw.',
      'Now, Paul returns on December 24 at Coca-Cola Arena in Dubai (Christmas Day morning in Australia) against former Glory kickboxing champion Cédric Doumbé. On paper, it is redemption by Jake Paul standards—and another lucrative spectacle where Paul holds a clear natural size advantage at cruiserweight.',
      'The danger is psychological. If Paul carries any mental scars or hesitation from the Joshua beating and Doumbé forces a real firefight, Paul does not have the defensive polish or ring IQ to swing a tough war back in his favor.',
      'His cleanest path to victory is disciplined distance: dancing behind the jab, banking early rounds on points, and waiting for Doumbé to fade before looking for a late stoppage. Even with some hesitation, the official Mack Sports call is Jake Paul by late knockout.',
    ],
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

];
