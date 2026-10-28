type LogoProps = {
  /** Rendered height in px. Width scales automatically. */
  height?: number;
  /** Extra classes on the root svg. */
  className?: string;
  /** Dims the mark and wordmark uniformly (footer usage). */
  muted?: boolean;
};

/**
 * Receptio wordmark: speech-bubble mark with a signal arc, plus the name.
 * Two tones since 28 Oct (not all white, his call): the whole word and the
 * bubble in the text colour, the signal arc and the dot of the i in grey.
 * Inline SVG so it stays crisp at any size, inherits the theme, and costs
 * ~2 KB instead of the 1 MB raster it replaces.
 */
export default function Logo({ height = 36, className = "", muted = false }: LogoProps) {
  const width = (height * 126) / 40;

  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 126 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Receptio"
      className={className}
      style={muted ? { opacity: 0.4 } : undefined}
    >
      {/* signal arc */}
      <path
        d="M7.5 15.5a13.5 13.5 0 0 1 12-8"
        stroke="var(--logo-grey, #A1A1AA)"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      {/* arc endpoint nub */}
      <rect x="4" y="15" width="5" height="8" rx="2.5" fill="var(--logo-grey, #A1A1AA)" />
      {/* speech bubble */}
      <path
        d="M14 14.5a4 4 0 0 1 4-4h11a4 4 0 0 1 4 4v7a4 4 0 0 1-4 4h-4.2l-3.4 4.2a.6.6 0 0 1-1.05-.38V25.5H18a4 4 0 0 1-4-4v-7Z"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* bubble eyes */}
      <circle cx="20.5" cy="18" r="1.35" fill="currentColor" />
      <circle cx="26.5" cy="18" r="1.35" fill="currentColor" />

      <text
        x="44"
        y="26.5"
        fill="currentColor"
        fontFamily="var(--font-bricolage), system-ui, sans-serif"
        fontSize="21"
        fontWeight="600"
        letterSpacing="-0.4"
      >
        receptıo
      </text>
      {/* The tittle of the i, drawn on its own so it can be grey: the word
          is set with a dotless ı. Placed from Bricolage Grotesque's metrics
          at 21px (i ascent 15.39, ı ascent 10.98, stem centre x 110.55). */}
      <circle cx="110.55" cy="12.6" r="1.5" fill="var(--logo-grey, #A1A1AA)" />
    </svg>
  );
}
