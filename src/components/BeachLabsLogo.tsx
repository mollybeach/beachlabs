type Props = {
  className?: string;
  size?: number;
};

/** Beach Labs mark — wave + horizon line */
export function BeachLabsLogo({ className, size = 24 }: Props) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <rect width="24" height="24" rx="6" fill="currentColor" opacity="0.12" />
      <path
        d="M3 14c2.5-2 5-2.5 9-2.5s6.5.5 9 2.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.5"
      />
      <path
        d="M4 16.5c2.2-1.2 4.8-1.8 8-1.8s5.8.6 8 1.8"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M5 12.5c1.8-1.5 4-2.2 7-2.2s5.2.7 7 2.2"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.7"
      />
      <circle cx="17.5" cy="7" r="2.25" fill="currentColor" opacity="0.9" />
    </svg>
  );
}
