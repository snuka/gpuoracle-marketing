export function LogoMark({ size = 22 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden
    >
      <circle
        cx="12"
        cy="12"
        r="10"
        stroke="var(--amber)"
        strokeWidth="1.5"
      />
      <circle
        cx="12"
        cy="12"
        r="5"
        stroke="var(--amber)"
        strokeWidth="1.5"
      />
      <circle cx="12" cy="12" r="1.5" fill="var(--amber)" />
      <path
        d="M12 2v4M12 18v4M2 12h4M18 12h4"
        stroke="var(--amber)"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
