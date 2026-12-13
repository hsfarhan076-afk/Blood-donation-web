interface LifeDropLogoProps {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md';
}

export function LifeDropLogo({ variant = 'light', size = 'md' }: LifeDropLogoProps) {
  const iconDim = size === 'sm' ? 'h-7 w-7' : 'h-8 w-8';
  const textClass =
    variant === 'dark'
      ? 'text-white'
      : 'text-[#102A43]';

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none">
      <svg
        viewBox="0 0 36 36"
        className={`${iconDim} shrink-0`}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M18 3.2C18 3.2 7.5 14.5 7.5 22.1C7.5 27.95 12.2 32.7 18 32.7C23.8 32.7 28.5 27.95 28.5 22.1C28.5 14.5 18 3.2 18 3.2Z"
          fill="#E53945"
        />
        <path
          d="M18 5.4C18 5.4 25.5 14.3 26.3 21.5C26.7 25.2 24.4 28.6 21.1 29.8"
          stroke="#FF8A92"
          strokeWidth="1.2"
          strokeLinecap="round"
          opacity="0.45"
        />
        <rect x="16.1" y="16.3" width="3.8" height="11.4" rx="1.1" fill="#FFFFFF" />
        <rect x="12.3" y="20.1" width="11.4" height="3.8" rx="1.1" fill="#FFFFFF" />
      </svg>
      <span
        className={`inline-flex items-baseline gap-1 font-bold tracking-tight ${
          size === 'sm' ? 'text-base' : 'text-lg'
        } ${textClass}`}
        style={{ fontFamily: 'var(--font-display)' }}
      >
        <span>LIFE</span>
        <span className="text-[#E53945]">DROP</span>
      </span>
    </span>
  );
}
