interface LogoProps {
  size?: 'md' | 'lg';
  /** 'dark' = black wordmark (light backgrounds), 'light' = white wordmark (dark backgrounds) */
  tone?: 'dark' | 'light';
  /** stacked = mark above wordmark (real-navbar style); default is side-by-side */
  stacked?: boolean;
}

/**
 * Original flame-style mark evoking the JazzCash brand (red + gold swooshes).
 * Not the official trademarked logo file — swap this SVG for the real asset
 * if JazzCash provides one.
 */
function FlameMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden fill="none">
      {/* gold swoosh — left, leaning right */}
      <path
        d="M21 5 C10 13 6.5 26 13 39 C14.5 41.5 17 43 19.5 43 C14 33 15 20 24 10 C23.5 8 22.5 6 21 5 Z"
        fill="#F6A51F"
      />
      {/* red swoosh — right, taller, leaning left */}
      <path
        d="M27 3 C38 10 43 24 37.5 38 C36 41 33.5 43 30.5 43.5 C37 32 35 17 25.5 7.5 C26 5.8 26.5 4.2 27 3 Z"
        fill="#ED1C24"
      />
    </svg>
  );
}

export default function Logo({ size = 'md', tone = 'dark', stacked = false }: LogoProps) {
  const markCls = stacked
    ? size === 'lg'
      ? 'h-9 w-9'
      : 'h-7 w-7'
    : size === 'lg'
      ? 'h-10 w-10'
      : 'h-8 w-8';
  const textCls = stacked
    ? size === 'lg'
      ? 'text-lg'
      : 'text-base'
    : size === 'lg'
      ? 'text-2xl'
      : 'text-xl';

  return (
    <span
      className={`select-none ${
        stacked ? 'inline-flex flex-col items-center gap-0.5' : 'inline-flex items-center gap-2'
      }`}
    >
      <FlameMark className={markCls} />
      <span
        className={`font-display font-extrabold tracking-tight leading-none ${textCls} ${
          tone === 'light' ? 'text-white' : 'text-ink'
        }`}
      >
        JazzCash
      </span>
    </span>
  );
}
