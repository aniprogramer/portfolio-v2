import { portfolioData } from "@/data/portfolio";

const items = Array.from(
  new Set(
    portfolioData.skills
      .flatMap((c) => c.skills.map((s) => s.name))
      .filter((n) => !["HTML", "CSS", "C", "Maven", "GitLab"].includes(n)),
  ),
);

export function Marquee() {
  return (
    <div
      aria-hidden="true"
      className="relative overflow-hidden border-y border-line bg-bg/60 py-5 backdrop-blur-sm [mask-image:linear-gradient(to_right,transparent,#000_10%,#000_90%,transparent)]"
    >
      <div className="animate-marquee flex w-max items-center whitespace-nowrap will-change-transform">
        {[0, 1].map((dup) => (
          <div key={dup} className="flex items-center gap-10 pr-10">
            {items.map((name) => (
              <span key={`${dup}-${name}`} className="flex items-center gap-10">
                <span className="font-display text-3xl italic text-fg/80 sm:text-4xl">{name}</span>
                <span className="text-gold/70">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
