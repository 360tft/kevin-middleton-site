export const SITE = {
  name: "Kevin Middleton",
  title: "Kevin Middleton: football coach and AI builder",
  description:
    "UEFA Licensed, coached since 2010. I help football founders, clubs and federations build AI that coaches use. Free cheat sheet for coaches.",
  url: "https://kevinmiddleton.360tft.com",
} as const;

export const SOCIAL = {
  twitter: "https://x.com/coach_kevin_m",
  twitterBrand: "https://x.com/360_tft",
  instagram: "https://www.instagram.com/coach_kevin_middleton",
  linkedin: "https://www.linkedin.com/in/kevinmiddleton82/",
  youtube: "https://www.youtube.com/@360TFT",
  telegram: "https://t.me/+eO5eH4JTL01iYTJk",
  whatsapp: "https://chat.whatsapp.com/KLGVG3ro1npHC5mHiI0Pmq",
  email: "admin@360tft.com",
} as const;

export const CONSULTING = {
  title: "Book a Call",
  price: "$250/hr",
  headline: "One focused hour with someone who has built and coached at the same time.",
  differentiator:
    "Most AI consultants do not know coaching. I do. I will tell you why your tool is not landing with coaches and exactly what to change so it does.",
  whatYouGet: [
    "A build plan: stack, prompts, costs, and what to skip",
    "Why your product is not landing with coaches, and how to fix it",
    "A straight answer on the next move: build, hire, or kill it",
    "Message access after the call for quick second opinions",
  ],
  howIWork: [
    "Eight live AI products in football, so the answers come from real builds, not theory",
    "You leave with a plan you can action that week, not a slide deck or a report",
  ],
  ctaLabel: "Book a call",
  ctaUrl: "https://cal.com/coachkevinm/consultation",
} as const;

const UTM = "utm_source=kevinsite";

/** FootballGPT counts sign-ups by this tag. Our links hide the referrer, so nothing else shows the source. */
export const footballGptLink = (place: string) => `https://footballgpt.co/?pid=kevinsite-${place}`;

export const COACHING_LADDER = [
  {
    tier: "Free",
    name: "The Small-Sided Games Cheat Sheet",
    price: "Free",
    blurb: "The practice structure every grassroots coach should know by heart. Start here.",
    url: `https://premium.360tft.com/l/ssg-cheat-sheet?${UTM}&utm_medium=coaching-section&utm_campaign=ssg-cheat-sheet`,
  },
  {
    tier: "$10",
    name: "200+ Football Training Sessions",
    price: "$10",
    blurb: "Over 200 ready-to-use sessions across match-based training, ball mastery, 1v1s, finishing, technical work, small-sided games and possession. Planning your next session at 10pm becomes a 30-second job.",
    url: `https://360tft.com/l/TrainingSessionsForAllAges?${UTM}&utm_medium=coaching-section&utm_campaign=sessions`,
  },
  {
    tier: "$40",
    name: "The 360TFT Coaching Framework",
    price: "$40",
    blurb: "Master The Ball, Master The Opponent and Master The Game as one coaching framework, plus the Grassroots Football Pack. A model to guide your team through every age and stage.",
    url: `https://360tft.com/l/360TFTGM?${UTM}&utm_medium=coaching-section&utm_campaign=coaching-framework`,
  },
  {
    tier: "$100",
    name: "Coach Direct",
    price: "$100",
    blurb: "Two months of private WhatsApp access. Ask me anything, any day, same-day reply. Most direct way to work with me.",
    url: `https://premium.360tft.com/l/coach-direct?${UTM}&utm_medium=coaching-section&utm_campaign=coach-direct`,
  },
] as const;

export const HERO_CHEAT_SHEET_CTA = {
  label: "Free coaching cheat sheet",
  url: `https://premium.360tft.com/l/ssg-cheat-sheet?${UTM}&utm_medium=hero&utm_campaign=ssg-leadmagnet`,
} as const;

export const STORES = {
  library: "https://360tft.com",
  premium: "https://premium.360tft.com",
} as const;
