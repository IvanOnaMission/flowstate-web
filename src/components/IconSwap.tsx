import type { ReactNode } from "react";

/**
 * Crossfade between icons with a blur (D64). All icons sit stacked in one
 * fixed box, so swapping never shifts layout; the outgoing icon blurs and
 * shrinks while the incoming one sharpens, which reads as a morph rather than
 * a hard swap. CSS lives in globals.css (.icon-swap).
 */
export default function IconSwap({
  active,
  icons,
  size = 18,
  className = "",
}: {
  active: string;
  icons: Record<string, ReactNode>;
  size?: number;
  className?: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={`icon-swap ${className}`}
      style={{ width: size, height: size }}
    >
      {Object.entries(icons).map(([key, icon]) => (
        <span key={key} data-on={key === active ? "true" : "false"} className="inline-flex">
          {icon}
        </span>
      ))}
    </span>
  );
}

/* Shared 18px stroke icons. currentColor so they follow the button text. */
const svg = (d: ReactNode) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
    {d}
  </svg>
);

export const icons = {
  arrow: svg(<path d="M5 12h14M13 6l6 6-6 6" />),
  check: svg(<path d="M5 12.5l4.5 4.5L19 7.5" />),
  plus: svg(<path d="M12 5v14M5 12h14" />),
  minus: svg(<path d="M5 12h14" />),
  alert: svg(<path d="M12 8v5M12 16.5v.5" />),
  spinner: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" className="animate-spin">
      <path d="M12 3a9 9 0 1 0 9 9" />
    </svg>
  ),
};
