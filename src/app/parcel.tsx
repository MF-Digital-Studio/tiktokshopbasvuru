/** Ana görsel: bantlanmış koli ve üstündeki gönderi etiketi. */
export function Parcel() {
  return (
    <svg viewBox="0 0 420 400" className="w-full max-w-md" aria-hidden="true">
      <ellipse cx="210" cy="372" rx="150" ry="16" fill="var(--color-ink)" opacity="0.15" />
      <g className="parcel-float" stroke="var(--color-ink)" strokeWidth="4" strokeLinejoin="round">
        <path d="M40 120 210 40l170 80-170 80Z" fill="#e6cba2" />
        <path d="M40 120v160l170 80V200Z" fill="var(--color-kraft)" />
        <path d="M380 120v160l-170 80V200Z" fill="#c29d6b" />
        <path d="m108 88 170 80v62l-22 -4-18 22v-60L68 107Z" fill="var(--color-post)" />
        <g transform="matrix(1 0.47 0 1 64 176)">
          <rect width="118" height="92" rx="4" fill="var(--color-paper)" />
          <path d="M12 18h72M12 32h94M12 46h58" fill="none" strokeWidth="5" strokeLinecap="round" />
          <path d="M14 62v18M22 62v18M27 62v18M37 62v18M43 62v18M54 62v18M60 62v18M70 62v18M79 62v18M85 62v18M96 62v18M104 62v18" fill="none" strokeWidth="3" />
        </g>
        <g transform="matrix(1 -0.47 0 1 270 222)" fill="none" stroke="var(--color-ink)">
          <path d="M18 66V14M6 28 18 12l12 16M58 66V14M46 28l12-16 12 16" strokeWidth="6" strokeLinecap="round" />
        </g>
      </g>
    </svg>
  );
}
