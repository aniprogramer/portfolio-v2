export function Logo({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" fill="none" aria-hidden="true" className={className}>
      <path d="M56 20 L50 20 L10 100 L34 100 L56 56 Z" fill="currentColor" />
      <path d="M64 20 L70 20 L110 100 L86 100 L64 56 Z" fill="var(--color-frost)" />
      <rect x="48" y="72" width="24" height="10" rx="2" fill="var(--color-gold)" />
    </svg>
  );
}
