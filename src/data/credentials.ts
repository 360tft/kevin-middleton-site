import { footballGptLink } from "@/lib/constants";

export interface Credential {
  name: string;
  metric: string;
  url?: string;
}

// Numbers verified against the internal portfolio metrics file (2026-05-04).
// Do not edit numbers without refreshing that file first.
export const credentials: Credential[] = [
  {
    name: "UEFA Licensed coach",
    metric: "UEFA Licensed, coached since 2010, coached over 1,000 players, worked at every level of the game, and over 25,000 people have signed up to my apps.",
  },
  {
    name: "FootballGPT",
    metric: "AI for coaching",
    url: footballGptLink("work"),
  },
  {
    name: "Football Coaching Academy",
    metric: "500+ member Skool community",
    url: "https://www.skool.com/coachingacademy",
  },
  {
    name: "CruiseGPT",
    metric: "59,000+ sailings, 14 AI advisors",
    url: "https://360cruising.com",
  },
  {
    name: "Gumroad store",
    metric: "Coaches in over 85 countries have downloaded my coaching resources",
    url: "https://kev1wired.gumroad.com",
  },
  {
    name: "The Rise of the Dogmatic Football Coach",
    metric: "Published book",
    url: "https://www.amazon.co.uk/dp/B0GF9VSGKG",
  },
  {
    name: "CoachPower Masterclass with Ray Power",
    metric: "4 lessons × 60 minutes, AI for coaches",
  },
  {
    name: "CoachReflect",
    metric: "AI coaching journal, 121 coaches",
    url: "https://coachreflection.com",
  },
  {
    name: "RefereeGPT",
    metric: "5 sports, 9 countries",
    url: "https://refereegpt.co",
  },
  {
    name: "AI Football Skool",
    metric: "Free 30-day AI course, 122 members",
    url: "https://www.skool.com/aifootball",
  },
  {
    name: "Football Coaching Directory on Skool",
    metric: "153 member free coaching community",
    url: "https://www.skool.com/360tft-7374",
  },
  {
    name: "CoachPa.ge",
    metric: "Coach profile SaaS, paying customers",
    url: "https://coachpa.ge",
  },
  {
    name: "Football Coaching Directory",
    metric: "Searchable coach directory",
    url: "https://fcd.football",
  },
  {
    name: "PlayReflect",
    metric: "100% free for players",
    url: "https://playreflect.com",
  },
  {
    name: "AI Football Marketplace",
    metric: "Public API gateway",
    url: "https://aifootball.co",
  },
  {
    name: "The 2 Drill Club",
    metric: "Skool community for $2/mo drills",
    url: "https://www.skool.com/the-2-drill-club-5017",
  },
];
