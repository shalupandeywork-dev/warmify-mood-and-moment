import type { CategoryId } from "@/lib/wellness";

/** Warmify's sun-and-horizon brand symbol. */
export function SunMark({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 40 40" aria-hidden="true">
      <circle cx="20" cy="22" r="9" fill="var(--sun)" />
      <g stroke="var(--sun-deep)" strokeWidth="1.6" strokeLinecap="round">
        <path d="M20 5v4M8 10l2.8 2.8M32 10l-2.8 2.8M4 22h4M32 22h4" />
      </g>
      <path d="M3 28c6-4 11-4 17 0s11 4 17 0v9H3z" fill="var(--forest)" />
      <path d="M3 32c6-3 11-3 17 0s11 3 17 0" stroke="var(--sage-strong)" strokeWidth="1.4" fill="none" />
    </svg>
  );
}

/** Abstract organic illustration per category; decorative only. */
export function CategoryArt({ category, className = "" }: { category: CategoryId; className?: string }) {
  const cls = `category-art ${className}`;
  if (category === "mood")
    return (
      <svg className={cls} viewBox="0 0 200 140" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <circle cx="140" cy="62" r="34" fill="var(--sun)" />
        <circle cx="140" cy="62" r="50" fill="none" stroke="var(--sun)" strokeOpacity=".5" />
        <circle cx="140" cy="62" r="66" fill="none" stroke="var(--sun)" strokeOpacity=".25" />
        <path d="M0 112c40-22 80-26 120-10s60 10 80 0v38H0z" fill="var(--sun-deep)" fillOpacity=".35" />
        <path d="M0 124c50-14 90-14 130-2s50 6 70 0v18H0z" fill="var(--sun-deep)" fillOpacity=".55" />
      </svg>
    );
  if (category === "kindness")
    return (
      <svg className={cls} viewBox="0 0 200 140" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <path d="M150 140C150 90 120 60 92 40c40 4 70 40 66 100z" fill="var(--sage-strong)" />
        <path d="M150 140c4-50 30-80 50-90-6 40-24 70-50 90z" fill="var(--forest)" fillOpacity=".5" />
        <path d="M128 140c-10-30-36-48-62-54 30-6 62 16 70 54z" fill="var(--forest)" fillOpacity=".3" />
        <path d="M92 40c22 20 46 52 58 100" stroke="var(--forest)" strokeOpacity=".5" fill="none" />
        <circle cx="54" cy="36" r="10" fill="var(--paper)" fillOpacity=".6" />
      </svg>
    );
  if (category === "perspective")
    return (
      <svg className={cls} viewBox="0 0 200 140" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <circle cx="62" cy="44" r="14" fill="var(--paper)" fillOpacity=".8" />
        <path d="M0 140l58-70 34 36 40-58 68 92z" fill="var(--sky-deep)" fillOpacity=".55" />
        <path d="M0 140l84-44 46 22 30-18 40 40z" fill="var(--forest)" fillOpacity=".45" />
        <path d="M0 98h200" stroke="var(--paper)" strokeOpacity=".5" strokeDasharray="2 6" />
      </svg>
    );
  return (
    <svg className={cls} viewBox="0 0 200 140" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <g fill="none" stroke="var(--forest)">
        <ellipse cx="140" cy="96" rx="20" ry="7" strokeOpacity=".7" />
        <ellipse cx="140" cy="96" rx="40" ry="14" strokeOpacity=".45" />
        <ellipse cx="140" cy="96" rx="62" ry="22" strokeOpacity=".28" />
        <ellipse cx="140" cy="96" rx="86" ry="31" strokeOpacity=".15" />
      </g>
      <circle cx="140" cy="60" r="11" fill="var(--forest)" />
      <path d="M140 72v18" stroke="var(--forest)" strokeWidth="2" />
    </svg>
  );
}

/** Layered landscape for the featured activity, sized by its container. */
export function LandscapeArt({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 400 260" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <circle cx="290" cy="96" r="44" fill="var(--sun)" className="landscape-sun" />
      <circle cx="290" cy="96" r="70" fill="var(--sun)" fillOpacity=".12" />
      <path d="M0 196c70-46 140-60 210-32s130 20 190-12v108H0z" fill="var(--sage-strong)" fillOpacity=".55" />
      <path d="M0 220c90-30 160-30 230-6s120 14 170-4v50H0z" fill="var(--mint)" fillOpacity=".35" />
      <path d="M60 210c0-30 10-50 24-66 4 22 0 46-24 66zM84 200c6-24 20-36 34-42-4 20-16 34-34 42z" fill="var(--mint)" fillOpacity=".6" />
    </svg>
  );
}

/** Small decorative shapes that vary the quote compositions. */
export function QuoteArt({ variant }: { variant: number }) {
  const v = variant % 4;
  return (
    <svg className="quote-art" viewBox="0 0 120 120" aria-hidden="true">
      {v === 0 && <circle cx="90" cy="30" r="26" fill="currentColor" />}
      {v === 1 && <path d="M120 120C120 60 90 20 40 0c50 10 80 60 80 120z" fill="currentColor" />}
      {v === 2 && (
        <g fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="90" cy="30" r="12" /><circle cx="90" cy="30" r="24" /><circle cx="90" cy="30" r="36" />
        </g>
      )}
      {v === 3 && <path d="M20 120l40-56 22 26 38-50v80z" fill="currentColor" />}
    </svg>
  );
}