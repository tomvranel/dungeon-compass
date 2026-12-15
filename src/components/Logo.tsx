export function CompassMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <circle cx="32" cy="32" r="27" fill="#15120f" stroke="#e3b45c" strokeWidth="3" />
      <circle cx="32" cy="32" r="20" fill="none" stroke="#54463a" strokeWidth="1.5" strokeDasharray="2 3" />
      <path d="M9 32 L32 28 L55 32 L32 36 Z" fill="#3d3328" />
      <path d="M32 7 L37.5 32 L32 57 L26.5 32 Z" fill="#26201a" stroke="#e3b45c" strokeWidth="1.5" />
      <path d="M32 7 L37.5 32 L26.5 32 Z" fill="#e3b45c" />
      <circle cx="32" cy="32" r="3.2" fill="#f3cf85" />
    </svg>
  );
}
