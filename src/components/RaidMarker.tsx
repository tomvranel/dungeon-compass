/** Simple vector versions of the eight raid target markers. */
export type MarkerName = "Skull" | "Cross" | "Moon" | "Circle" | "Square" | "Diamond" | "Star" | "Triangle";

export function RaidMarker({ name, className = "h-5 w-5" }: { name: MarkerName; className?: string }) {
  const common = { className, viewBox: "0 0 24 24", "aria-hidden": true } as const;
  switch (name) {
    case "Star":
      return (
        <svg {...common}>
          <path d="M12 2.5l2.9 6.2 6.6.7-5 4.5 1.5 6.6L12 17.2 6 20.5l1.5-6.6-5-4.5 6.6-.7z" fill="#f5d33b" stroke="#8a6d00" strokeWidth="1" />
        </svg>
      );
    case "Circle":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="8.5" fill="#f08a24" stroke="#8a4500" strokeWidth="1" />
        </svg>
      );
    case "Diamond":
      return (
        <svg {...common}>
          <path d="M12 2.5l8 9.5-8 9.5-8-9.5z" fill="#b25be0" stroke="#5a1f80" strokeWidth="1" />
        </svg>
      );
    case "Triangle":
      return (
        <svg {...common}>
          <path d="M12 3l9.5 17h-19z" fill="#3fbf3f" stroke="#145f14" strokeWidth="1" />
        </svg>
      );
    case "Moon":
      return (
        <svg {...common}>
          <path d="M15.5 3.2A9 9 0 1 0 20.8 15 7 7 0 0 1 15.5 3.2z" fill="#cfe3f5" stroke="#5f7d99" strokeWidth="1" />
        </svg>
      );
    case "Square":
      return (
        <svg {...common}>
          <rect x="4" y="4" width="16" height="16" rx="1.5" fill="#2f8ff0" stroke="#0d3f75" strokeWidth="1" />
        </svg>
      );
    case "Cross":
      return (
        <svg {...common}>
          <path d="M5 7.5L7.5 5 12 9.5 16.5 5 19 7.5 14.5 12 19 16.5 16.5 19 12 14.5 7.5 19 5 16.5 9.5 12z" fill="#e8403a" stroke="#7a1410" strokeWidth="1" />
        </svg>
      );
    case "Skull":
      return (
        <svg {...common}>
          <path d="M12 2.8c-4.6 0-8 3.3-8 7.6 0 2.6 1.2 4.4 3 5.5v3.3h2.3v-2h1.4v2h2.6v-2h1.4v2H17v-3.3c1.8-1.1 3-2.9 3-5.5 0-4.3-3.4-7.6-8-7.6z" fill="#f2f2f2" stroke="#6b6b6b" strokeWidth="1" />
          <circle cx="8.8" cy="10.8" r="2" fill="#1a1a1a" />
          <circle cx="15.2" cy="10.8" r="2" fill="#1a1a1a" />
          <path d="M12 13.2l-1.2 2h2.4z" fill="#1a1a1a" />
        </svg>
      );
  }
}
