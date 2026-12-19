type MarkProps = {
  className?: string;
};

/**
 * Logo monokrom bergaya geometris-piksel 1:1 dengan karakter referensi:
 * siluet huruf M / dua benteng-bidak berhadapan yang ringkas dan tegas.
 */
export function ClubMark({ className = "h-8 w-8" }: MarkProps) {
  return (
    <svg className={className} viewBox="0 0 44 40" fill="none" aria-hidden="true">
      {/* Kaki benteng kiri & kanan */}
      <rect x="2" y="29" width="10" height="4" rx="0.5" fill="currentColor" />
      <rect x="3" y="22" width="8" height="7" fill="currentColor" />
      <rect x="1" y="13" width="12" height="9" rx="1" fill="currentColor" />
      {/* Crown notches kiri */}
      <rect x="1" y="9" width="3" height="4" fill="currentColor" />
      <rect x="5.5" y="9" width="3" height="4" fill="currentColor" />
      <rect x="10" y="9" width="3" height="4" fill="currentColor" />

      {/* Kaki benteng kanan */}
      <rect x="32" y="29" width="10" height="4" rx="0.5" fill="currentColor" />
      <rect x="33" y="22" width="8" height="7" fill="currentColor" />
      <rect x="31" y="13" width="12" height="9" rx="1" fill="currentColor" />
      {/* Crown notches kanan */}
      <rect x="31" y="9" width="3" height="4" fill="currentColor" />
      <rect x="35.5" y="9" width="3" height="4" fill="currentColor" />
      <rect x="40" y="9" width="3" height="4" fill="currentColor" />

      {/* Jembatan kotak catur tengah membentuk huruf M khas referensi */}
      <rect x="13" y="6" width="5.5" height="5.5" fill="currentColor" />
      <rect x="25.5" y="6" width="5.5" height="5.5" fill="currentColor" />
      <rect x="19" y="12.5" width="6" height="6" fill="currentColor" />
      <rect x="13.5" y="18.5" width="4.5" height="4.5" fill="currentColor" opacity="0.45" />
      <rect x="26" y="18.5" width="4.5" height="4.5" fill="currentColor" opacity="0.45" />
      {/* Base dots */}
      <rect x="1" y="34" width="12" height="2.2" fill="currentColor" opacity="0.85" />
      <rect x="31" y="34" width="12" height="2.2" fill="currentColor" opacity="0.85" />
    </svg>
  );
}

export function Sparkle({ className = "h-8 w-8" }: MarkProps) {
  return (
    <svg className={className} viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <path
        d="M20 0c1.1 13.5 5.4 18.8 20 20-14.6 1.2-18.9 6.5-20 20-1.1-13.5-5.4-18.8-20-20 14.6-1.2 18.9-6.5 20-20Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function InstagramIcon({ className = "h-5 w-5" }: MarkProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="17.4" cy="6.6" r="1.2" fill="currentColor" />
    </svg>
  );
}
