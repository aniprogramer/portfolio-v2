export interface ContributionDay {
  date: string;
  count: number;
  level: number;
}

export interface Contributions {
  user: string;
  total: number;
  days: ContributionDay[];
}

/**
 * Reads the public contribution calendar from a GitHub profile (no token needed), refreshed at most
 * once a day. Returns null if GitHub is unreachable or changes its markup, so the graph is simply hidden.
 */
export async function getContributions(profileUrl: string): Promise<Contributions | null> {
  const user = profileUrl.replace(/\/+$/, "").split("/").pop();
  if (!user) return null;
  try {
    const res = await fetch(`https://github.com/users/${user}/contributions`, {
      headers: { "X-Requested-With": "XMLHttpRequest" },
      next: { revalidate: 86400 },
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) return null;
    return parseContributions(user, await res.text());
  } catch {
    return null;
  }
}

export function parseContributions(user: string, html: string): Contributions | null {
  const counts = new Map<string, number>();
  for (const m of html.matchAll(/<tool-tip[^>]*\sfor="([^"]+)"[^>]*>\s*(No|[\d,]+) contributions?\b/g)) {
    counts.set(m[1], m[2] === "No" ? 0 : Number(m[2].replace(/,/g, "")));
  }
  const days: ContributionDay[] = [];
  for (const [cell] of html.matchAll(/<td[^>]*ContributionCalendar-day[^>]*>/g)) {
    const attr = (name: string) => cell.match(new RegExp(`\\s${name}="([^"]*)"`))?.[1];
    const date = attr("data-date");
    if (!date) continue;
    days.push({ date, count: counts.get(attr("id") ?? "") ?? 0, level: Number(attr("data-level") ?? 0) });
  }
  if (days.length === 0) return null;
  days.sort((a, b) => a.date.localeCompare(b.date));
  const heading = html.match(/([\d,]+)\s+contributions?\s+in the last year/);
  const total = heading ? Number(heading[1].replace(/,/g, "")) : days.reduce((sum, d) => sum + d.count, 0);
  return { user, total, days };
}
