import type { Contributions } from "@/lib/github";

const LEVELS = ["bg-white/[0.06]", "bg-gold/25", "bg-gold/45", "bg-gold/70", "bg-gold"];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const label = (date: string) => {
  const [y, m, d] = date.split("-").map(Number);
  return `${d} ${MONTHS[m - 1]} ${y}`;
};

/** GitHub-style calendar: one column per week, Sunday at the top. */
export function ContributionGraph({ data }: { data: Contributions }) {
  const lead = new Date(`${data.days[0].date}T00:00:00Z`).getUTCDay();
  const cells = [...Array<null>(lead).fill(null), ...data.days];
  const weeks = Array.from({ length: Math.ceil(cells.length / 7) }, (_, i) => cells.slice(i * 7, i * 7 + 7));
  const month = (i: number) => weeks[i]?.find(Boolean)?.date.slice(5, 7);

  return (
    <figure className="min-w-0">
      <figcaption className="mb-5 flex flex-wrap items-baseline justify-between gap-3">
        <span className="font-display text-2xl text-fg sm:text-3xl">
          {data.total.toLocaleString("en-US")} contributions <em className="text-muted">in the last year</em>
        </span>
        <a
          href={`https://github.com/${data.user}`}
          target="_blank"
          rel="noopener noreferrer"
          className="eyebrow inline-flex min-h-11 items-center text-gold hover:text-fg"
        >
          @{data.user} on GitHub ↗
        </a>
      </figcaption>

      {/* rtl on the scroller makes narrow screens open on the most recent weeks */}
      <div className="overflow-x-auto pb-2 [direction:rtl]" tabIndex={0} aria-label="Contribution calendar, scroll sideways for older weeks">
        <div
          role="img"
          aria-label={`${data.total} GitHub contributions between ${label(data.days[0].date)} and ${label(data.days[data.days.length - 1].date)}`}
          className="flex min-w-[680px] gap-[3px] [direction:ltr]"
        >
          {weeks.map((week, i) => (
            <div key={i} className="flex min-w-0 flex-1 flex-col gap-[3px]">
              <span className="h-4 whitespace-nowrap font-mono text-[0.58rem] uppercase text-dim">
                {month(i) !== month(i - 1) && month(i + 1) === month(i) ? MONTHS[Number(month(i)) - 1] : ""}
              </span>
              {week.map((d, j) =>
                d ? (
                  <span
                    key={d.date}
                    title={`${d.count} contribution${d.count === 1 ? "" : "s"} on ${label(d.date)}`}
                    className={`aspect-square w-full rounded-[2px] ${LEVELS[d.level] ?? LEVELS[0]}`}
                  />
                ) : (
                  <span key={j} className="aspect-square w-full" />
                ),
              )}
            </div>
          ))}
        </div>
      </div>

      <div aria-hidden="true" className="mt-3 flex items-center justify-end gap-1.5 font-mono text-[0.58rem] uppercase tracking-[0.16em] text-dim">
        Less
        {LEVELS.map((l) => (
          <span key={l} className={`h-2.5 w-2.5 rounded-[2px] ${l}`} />
        ))}
        More
      </div>
    </figure>
  );
}
