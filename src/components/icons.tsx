import type { LucideProps } from "lucide-react";

/**
 * Lucide has no tooth. Drawn on the same 24px grid and stroke as the rest of
 * the set, so it sits next to them without looking borrowed.
 */
export function Tooth({ size = 24, strokeWidth = 1.75, ...rest }: LucideProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...rest}
    >
      <path d="M7.5 3C5 3 3.5 5 3.5 7.5c0 2.6 1.2 4.2 1.9 6.4.6 2 .9 4.4 1.6 5.8.4.9 1.4 1 1.9.1.6-1.1.9-3.2 1.6-4.4.4-.7.9-1 1.5-1s1.1.3 1.5 1c.7 1.2 1 3.3 1.6 4.4.5.9 1.5.8 1.9-.1.7-1.4 1-3.8 1.6-5.8.7-2.2 1.9-3.8 1.9-6.4C20.5 5 19 3 16.5 3c-1.9 0-2.9 1-4.5 1S9.4 3 7.5 3Z" />
    </svg>
  );
}
