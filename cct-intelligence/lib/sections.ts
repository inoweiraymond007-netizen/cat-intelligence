export type Section = {
  slug: string;
  title: string;
  phase: number;
  blurb: string;
};

export const sections: Section[] = [
  { slug: "central-banks", title: "Central banks", phase: 1, blurb: "Policy rate, stance and forward guidance for eight central banks." },
  { slug: "macro", title: "Macro data", phase: 1, blurb: "Previous, consensus and actual readings for inflation, growth and jobs." },
  { slug: "pairs", title: "Pair comparison", phase: 1, blurb: "Two economies side by side for each currency pair." },
  { slug: "watchlist", title: "Watchlist", phase: 1, blurb: "The pairs you follow, with their current fundamental bias." },
  { slug: "yields", title: "Bond yields", phase: 2, blurb: "2-year and 10-year yields and the differentials between countries." },
  { slug: "rate-expectations", title: "Rate expectations", phase: 2, blurb: "What markets expect each central bank to do next." },
  { slug: "strength", title: "Currency strength", phase: 2, blurb: "A ranking with visible criteria and weights you control." },
  { slug: "calendar", title: "Economic calendar", phase: 2, blurb: "Upcoming releases and central-bank events." },
  { slug: "alerts", title: "Repricing alerts", phase: 3, blurb: "Changes in market expectations worth your attention." },
  { slug: "cct", title: "CCT alignment", phase: 4, blurb: "Your chart analysis set against the fundamental bias." },
];

export const dataStatuses = [
  { label: "Live", note: "Streaming from a provider", tone: "accent" },
  { label: "Delayed", note: "Provider data with a time lag", tone: "amber" },
  { label: "Historical", note: "Published figures, may be revised", tone: "muted" },
  { label: "Manual", note: "Entered by you", tone: "muted" },
] as const;
