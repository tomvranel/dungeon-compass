/* Shared pieces for the generated Open Graph images (rendered by next/og, so inline styles only). */

export const OG_SIZE = { width: 1200, height: 630 };

const C = {
  ink: "#0e0c0a",
  stone: "#1d1914",
  edge: "#3d3328",
  parch: "#efe6d6",
  parch2: "#cdbfa8",
  dim: "#9d8f7a",
  gold: "#e3b45c",
  gold2: "#f3cf85",
  arcane: "#5fc9bf",
};

function Compass({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64">
      <rect width="64" height="64" rx="14" fill="#15120f" />
      <circle cx="32" cy="32" r="22" fill="none" stroke="#e3b45c" strokeWidth="3" />
      <path d="M32 9 L37 32 L32 55 L27 32 Z" fill="#26201a" stroke="#e3b45c" strokeWidth="1.5" />
      <path d="M32 9 L37 32 L27 32 Z" fill="#e3b45c" />
      <path d="M9 32 L32 28 L55 32 L32 36 Z" fill="#3d3328" />
      <circle cx="32" cy="32" r="3" fill="#f3cf85" />
    </svg>
  );
}

function Pill({ children, accent }: { children: React.ReactNode; accent?: string }) {
  return (
    <div
      style={{
        display: "flex",
        padding: "10px 22px",
        borderRadius: 999,
        border: `2px solid ${accent ?? C.edge}`,
        color: accent ?? C.parch2,
        background: C.stone,
        fontSize: 28,
        fontWeight: 600,
      }}
    >
      {children}
    </div>
  );
}

export function OgCard({
  kicker,
  title,
  text,
  pills = [],
}: {
  kicker: string;
  title: string;
  text: string;
  pills?: { label: string; accent?: "gold" | "arcane" }[];
}) {
  const accent = (a?: "gold" | "arcane") => (a === "gold" ? C.gold : a === "arcane" ? C.arcane : undefined);
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "64px 72px",
        background: `radial-gradient(900px 500px at 0% 0%, rgba(227,180,92,0.16), transparent 60%), radial-gradient(800px 500px at 100% 100%, rgba(95,201,191,0.10), transparent 60%), ${C.ink}`,
        color: C.parch,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
        <Compass size={64} />
        <div style={{ display: "flex", fontSize: 30, fontWeight: 700, letterSpacing: 4, color: C.gold }}>
          DUNGEON COMPASS
        </div>
        <div style={{ display: "flex", marginLeft: "auto", fontSize: 26, color: C.dim }}>{kicker}</div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 26 }}>
        <div style={{ display: "flex", fontSize: title.length > 26 ? 76 : 92, fontWeight: 700, lineHeight: 1.05, color: C.parch }}>
          {title}
        </div>
        {pills.length > 0 && (
          <div style={{ display: "flex", flexWrap: "wrap", gap: 14 }}>
            {pills.map((p) => (
              <Pill key={p.label} accent={accent(p.accent)}>
                {p.label}
              </Pill>
            ))}
          </div>
        )}
      </div>
      <div style={{ display: "flex", fontSize: 30, lineHeight: 1.4, color: C.parch2, maxWidth: 1050 }}>{text}</div>
    </div>
  );
}

/** Cut text to roughly two lines on the card, on a word boundary. */
export function clip(text: string, max = 125): string {
  if (text.length <= max) return text;
  return text.slice(0, text.lastIndexOf(" ", max)).replace(/[,.;:]$/, "") + "…";
}
