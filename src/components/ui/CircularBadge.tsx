/** Slowly rotating circular text badge with a fixed centre glyph. */
export function CircularBadge({
  text = "INCOMING ANALYST AT DELOITTE INDIA · ",
  className = "",
}: {
  text?: string;
  className?: string;
}) {
  return (
    <div className={`relative ${className}`} aria-hidden="true">
      <svg viewBox="0 0 120 120" className="h-full w-full animate-spin-slow">
        <defs>
          <path id="badge-circle" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" />
        </defs>
        <text className="fill-fg font-mono" style={{ fontSize: 8.6, letterSpacing: "0.22em" }}>
          <textPath href="#badge-circle">{text.repeat(1)}</textPath>
        </text>
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gold text-[#0b0d0f]">
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M7 17 17 7M8 7h9v9" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </div>
    </div>
  );
}
