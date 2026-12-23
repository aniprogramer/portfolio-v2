/** What each project's floating card shows in the journey. Keyed by the project's slug. */
export interface Card {
  /** The one line worth remembering about the project. */
  hook: string;
  /** How it works, in three steps. */
  steps: [string, string, string];
  image: string;
  /** Screenshot brightness: light interfaces are turned down so they don't glare. */
  light?: number;
}

const img = (path: string) => `/images/projects/${path}.webp`;

export const CARDS: Record<string, Card> = {
  wanderlust: { hook: "Booked only once the host says yes.", steps: ["Request", "Host approves", "Booked"], image: img("wanderlust/explore") },
  "sentinel-agents": { hook: "Finds the flaw, then tries to exploit it.", steps: ["Scan", "Sandbox exploit", "Patch"], image: img("sentinel-agents/dashboard") },
  "zerodha-clone": { hook: "Place an order, watch holdings change.", steps: ["Order", "API", "Holdings"], image: img("zerodha-clone/holdings"), light: 0.86 },
  antarsetu: { hook: "The server decides who can do what.", steps: ["Join", "Role assigned", "Live"], image: img("sangam-connect/home") },
  "dga-sentry": { hook: "Every verdict comes with its reasons.", steps: ["Domain", "13 features", "Verdict + why"], image: img("dga-sentry/malicious-domain-analysis") },
  "saturn-escape": { hook: "A five-minute space film, rendered live.", steps: ["Saturn", "Portal", "New galaxy"], image: img("saturn-escape/portal") },
};
