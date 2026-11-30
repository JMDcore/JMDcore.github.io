interface BrandMarkProps {
  variant: 'symbol' | 'wordmark';
  className?: string;
  title?: string;
}

export function BrandMark({ variant, className = '', title }: BrandMarkProps) {
  const accessibility = title
    ? { role: 'img', 'aria-label': title }
    : { 'aria-hidden': true };

  if (variant === 'wordmark') {
    return (
      <svg
        className={`brand-mark brand-mark--wordmark ${className}`.trim()}
        viewBox="0 0 300 90"
        focusable="false"
        data-brand-mark="wordmark"
        {...accessibility}
      >
        <text x="5" y="61" className="brand-mark__jmd">jmd</text>
        <text x="118" y="61" className="brand-mark__separator">.</text>
        <text x="143" y="61" className="brand-mark__core-text">core</text>
        <text x="237" y="61" className="brand-mark__call">()</text>
      </svg>
    );
  }

  return (
    <svg
      className={`brand-mark brand-mark--symbol ${className}`.trim()}
      viewBox="0 0 96 96"
      focusable="false"
      data-brand-mark="symbol"
      {...accessibility}
    >
      <rect x="3" y="3" width="90" height="90" rx="21" fill="#10151d" stroke="#303a47" strokeWidth="2" />
      <path
        data-brand-bracket="left"
        d="M31 28 15 48l16 20"
        fill="none"
        stroke="currentColor"
        strokeWidth="9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        data-brand-bracket="right"
        d="m65 28 16 20-16 20"
        fill="none"
        stroke="currentColor"
        strokeWidth="9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle data-brand-core="" cx="48" cy="48" r="8" fill="#63d8a3" />
    </svg>
  );
}
