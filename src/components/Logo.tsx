/** Bildmarke: Fassade mit einer hervorgehobenen Wohnung. */
export function LogoIcon({ size = 30 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <rect width="32" height="32" rx="8" fill="#0b6b70" />
      <rect x="8" y="7" width="16" height="19" rx="1.5" stroke="#fff" strokeWidth="1.6" />
      <path d="M8 13.3h16M8 19.6h16M16 7v19" stroke="#fff" strokeWidth="1.2" strokeOpacity="0.55" />
      <rect x="16.6" y="13.9" width="6.8" height="5.1" fill="#7fd1cc" />
    </svg>
  );
}

export default function Logo({ height = 30 }: { height?: number }) {
  return (
    <span className="brand">
      <LogoIcon size={height} />
      <span className="brand-word">
        flatplan<span className="brand-tld">.de</span>
      </span>
    </span>
  );
}
