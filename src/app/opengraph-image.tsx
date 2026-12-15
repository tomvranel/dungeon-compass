import { ImageResponse } from "next/og";
import { OgCard, OG_SIZE } from "@/lib/og/card";
import { getAllDungeons } from "@/lib/dungeons";

export const alt = "Dungeon Compass: WoW: Forever dungeon guides";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  const all = getAllDungeons();
  const fresh = all.filter((d) => d.isNew).length;
  return new ImageResponse(
    (
      <OgCard
        kicker="WoW: Forever"
        title="Know the dungeon before you pull."
        text="Routes, shortcuts, quest objectives, boss mechanics and loot, written for players running them for the first time."
        pills={[
          { label: `${all.length} dungeons`, accent: "gold" },
          { label: `${fresh} new in Forever`, accent: "arcane" },
          { label: "Run mode" },
          { label: "Loot by class" },
        ]}
      />
    ),
    { ...size },
  );
}
