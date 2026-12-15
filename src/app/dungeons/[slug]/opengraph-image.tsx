import { ImageResponse } from "next/og";
import { OgCard, OG_SIZE, clip } from "@/lib/og/card";
import { getAllDungeons, getDungeon } from "@/lib/dungeons";

export const alt = "Dungeon guide";
export const size = OG_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return getAllDungeons().map((d) => ({ slug: d.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const d = getDungeon(slug);
  if (!d) return new ImageResponse(<OgCard kicker="WoW: Forever" title="Dungeon Compass" text="Dungeon guides for WoW: Forever." />, { ...size });
  const pills: { label: string; accent?: "gold" | "arcane" }[] = [
    { label: `Levels ${d.levels.min}–${d.levels.max}`, accent: "gold" },
    ...(d.isNew ? [{ label: "New in Forever", accent: "arcane" as const }] : []),
    { label: d.zone },
    { label: `${d.bosses.length} bosses` },
    ...(d.estMinutes ? [{ label: `${d.estMinutes[0]}–${d.estMinutes[1]} min` }] : []),
  ];
  return new ImageResponse(<OgCard kicker="Dungeon guide" title={d.name} text={clip(d.summary)} pills={pills} />, { ...size });
}
