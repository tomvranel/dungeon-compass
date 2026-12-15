import { dungeons } from "@/data/dungeons";
import type { Dungeon, FactionScope } from "./types";

const sorted = [...dungeons].sort(
  (a, b) => a.levels.min - b.levels.min || a.levels.max - b.levels.max || a.name.localeCompare(b.name),
);

export function getAllDungeons(): Dungeon[] {
  return sorted;
}

export function getDungeon(slug: string): Dungeon | undefined {
  return sorted.find((d) => d.slug === slug);
}

export function getWings(d: Dungeon): Dungeon[] {
  if (!d.complex) return [];
  return sorted.filter((x) => x.complex?.slug === d.complex!.slug);
}

export function questCount(d: Dungeon, faction: FactionScope | "any" = "any"): number {
  if (faction === "any" || faction === "both") return d.quests.length;
  return d.quests.filter((q) => q.faction === "both" || q.faction === faction).length;
}

/** Summary of a dungeon small enough to ship to client components. */
export interface DungeonSummary {
  slug: string;
  name: string;
  /** Compact label for tight spots, e.g. "SM: Graveyard" for a wing of a complex. */
  shortName: string;
  abbr: string;
  isNew: boolean;
  complex?: string;
  min: number;
  max: number;
  zone: string;
  continent: string;
  bosses: number;
  questsAlliance: number;
  questsHorde: number;
  difficulty: number;
  estMinutes?: [number, number];
  tags: string[];
  summary: string;
}

/** "Scarlet Monastery" + "Graveyard" -> "SM: Graveyard"; one-word complexes keep their name. */
export function shortName(d: Dungeon): string {
  if (!d.complex) return d.name;
  const words = d.complex.name.split(/\s+/).filter(Boolean);
  const prefix = words.length > 1 ? words.map((w) => w[0].toUpperCase()).join("") : d.complex.name;
  return `${prefix}: ${d.complex.wing}`;
}

export function toSummary(d: Dungeon): DungeonSummary {
  return {
    slug: d.slug,
    name: d.name,
    shortName: shortName(d),
    abbr: d.abbr,
    isNew: d.isNew,
    complex: d.complex?.name,
    min: d.levels.min,
    max: d.levels.max,
    zone: d.zone,
    continent: d.continent,
    bosses: d.bosses.length,
    questsAlliance: questCount(d, "alliance"),
    questsHorde: questCount(d, "horde"),
    difficulty: d.newPlayerDifficulty,
    estMinutes: d.estMinutes,
    tags: d.tags,
    summary: d.summary,
  };
}

/** Quest name -> faction, for filtering route objectives. A name used by quests of both factions counts as "both". */
export function questFactionMap(d: Dungeon): Record<string, FactionScope> {
  const map: Record<string, FactionScope> = {};
  for (const q of d.quests) {
    const prev = map[q.name];
    map[q.name] = prev && prev !== q.faction ? "both" : q.faction;
  }
  return map;
}
