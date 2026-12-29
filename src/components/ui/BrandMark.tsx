interface BrandMarkProps {
  tone?: 'light' | 'dark';
  compact?: boolean;
  showTagline?: boolean;
}

/**
 * Official Combass Holidays brand lockup pairing the real processed logo emblem
 * with razor-sharp web typography in the brand's white, obsidian-black, and royal-blue palette.
 */
export function BrandMark({
  tone = 'light',
  compact = false,
  showTagline = false,
}: BrandMarkProps) {
  const isLightOnDark = tone === 'light';
  const primaryText = isLightOnDark ? 'text-white' : 'text-[#050814]';
  const secondaryText = isLightOnDark ? 'text-[#93C5FD]' : 'text-[#1D4ED8]';
  const ruleClass = isLightOnDark ? 'bg-[#3B82F6]/80' : 'bg-[#1D4ED8]/70';
  const emblemSrc = isLightOnDark
    ? '/images/combass-emblem-dark.png'
    : '/images/combass-emblem-light.png';

  return (
    <span className="inline-flex items-center gap-3 select-none">
      <span
        className={`relative inline-flex shrink-0 items-center justify-center ${
          compact ? 'h-9 w-9' : 'h-12 w-12'
        }`}
      >
        <img
          src={emblemSrc}
          alt="Combass Holidays official compass globe emblem"
          className="h-full w-full object-contain drop-shadow-[0_2px_10px_rgba(37,99,235,0.4)]"
          loading="eager"
          decoding="sync"
        />
      </span>

      <span className="flex flex-col leading-none">
        <span
          className={`font-sans font-bold tracking-[0.2em] ${
            compact ? 'text-[0.98rem]' : 'text-[1.16rem]'
          } ${primaryText}`}
        >
          COMB
          <span className="bg-gradient-to-b from-[#38BDF8] via-[#2563EB] to-[#6366F1] bg-clip-text text-transparent">
            Λ
          </span>
          SS
        </span>
        <span className="mt-1 flex items-center gap-2">
          <span className={`h-px w-3.5 ${ruleClass}`} aria-hidden="true" />
          <span
            className={`font-sans text-[0.58rem] font-semibold tracking-[0.28em] uppercase ${secondaryText}`}
          >
            Holidays
          </span>
          <span className={`h-px w-3.5 ${ruleClass}`} aria-hidden="true" />
        </span>
        {showTagline && (
          <span
            className={`mt-2 text-[0.58rem] font-medium tracking-[0.18em] uppercase ${
              isLightOnDark ? 'text-[#B6C2D9]' : 'text-[#475569]'
            }`}
          >
            Travel • Explore • Make Memories
          </span>
        )}
      </span>
    </span>
  );
}
