/**
 * Dungeon Compass data model.
 *
 * Every dungeon lives in `src/data/dungeons/<slug>.ts` and default-exports one `Dungeon`.
 * Write for a NEW player: short sentences, plain words, explain jargon the first time.
 * All prose must be original writing (paraphrase sources, never copy their sentences).
 * IDs (itemId, npcId, questId, spellId) are WoW: Forever game IDs; they power Wowhead tooltips.
 */

export type Faction = "alliance" | "horde";
export type FactionScope = Faction | "both";
export type Continent = "Eastern Kingdoms" | "Kalimdor";
export type Role = "tank" | "healer" | "dps";

export type DungeonTag =
  | "key" // a key opens a door / shortcut / the whole instance
  | "attunement" // an attunement item or quest chain is needed
  | "escort" // an escort event exists
  | "event" // a scripted event (gong, summon, wave defence, timed run, ...)
  | "timed" // something in the run is on a timer
  | "item-required" // you need to bring or loot an item to progress / summon a boss
  | "shortcut" // notable shortcuts exist (see route steps)
  | "swim" // a swim section or swim shortcut
  | "jump" // a jump-down shortcut or jumping section
  | "optional-bosses" // bosses you can skip
  | "rare-spawn" // a rare boss that doesn't always spawn
  | "lockpicking" // rogues can open doors/chests with lockpicking
  | "long" // a long run (90+ minutes)
  | "multi-wing" // part of a bigger complex (Scarlet Monastery, Dire Maul, ...)
  | "dangerous-approach"; // the way to the entrance is dangerous (elites, enemy faction land)

export interface Dungeon {
  /** URL slug, kebab-case, e.g. "hall-of-thanes". Must equal the file name. */
  slug: string;
  name: string;
  /** Common abbreviation players use in chat, e.g. "HoT". */
  abbr: string;
  /** True if the dungeon is brand new in WoW: Forever (not in original Classic). */
  isNew: boolean;
  /** True when the guide is built from Classic-era sources because the dungeon wasn't open in the Forever beta. */
  classicSources?: boolean;
  /** Set when the dungeon is one wing of a bigger complex. */
  complex?: { slug: string; name: string; wing: string };
  levels: {
    /** Level range from the in-game Looking For Group tool. */
    min: number;
    max: number;
    /** Minimum level to enter, if known. */
    minEntry?: number;
    /** Level of regular enemies, e.g. "13-15". */
    mobs?: string;
    /** Level of the bosses, e.g. "16" or "16-18". */
    bosses?: string;
  };
  /** Zone that contains the entrance, e.g. "Ironforge" or "The Barrens". */
  zone: string;
  continent: Continent;
  groupSize: number;
  biome?: string;
  /** Typical full-clear time in minutes for a normal pug at the right level, [min, max]. */
  estMinutes?: [number, number];
  /** How punishing it is for new players: 1 = very forgiving ... 5 = brutal. */
  newPlayerDifficulty: 1 | 2 | 3 | 4 | 5;
  /** Which faction has quests here. */
  questFaction: FactionScope | "none";
  /** One or two plain sentences: what this place is and why you'd go. */
  summary: string;
  /** 3–6 bullets: the most important things to know before going in. */
  atAGlance: string[];
  /** WoW: Forever Legacy challenge this dungeon counts toward. */
  legacy?: { challenge: string; requirement: string };
  tags: DungeonTag[];

  gettingThere: GettingThere;
  requirements: Requirement[];
  mechanics: Mechanic[];
  quests: Quest[];
  /** The route, in order, from the entrance to the last boss (and back out if needed). */
  route: RouteStep[];
  bosses: Boss[];
  /** Notable non-boss enemies worth warning about. */
  dangers: Danger[];
  loot: LootItem[];
  tips: Tip[];
  sources: SourceRef[];
  /** ISO date this entry was compiled, e.g. "2026-12-15". */
  updated: string;
}

export interface GettingThere {
  entrance: {
    zone: string;
    subzone?: string;
    /** Map coordinates of the entrance in `zone`, e.g. [52.8, 49.6]. */
    coords?: [number, number];
    /** How to find the actual portal once you are close (1–3 sentences). */
    description: string;
  };
  /** Closest flight masters, e.g. { alliance: "Thelsamar, Loch Modan", horde: "..." }. */
  flightPaths?: { alliance?: string; horde?: string };
  /** Step-by-step travel from a hub, one per faction (or "both"). */
  routes: { faction: FactionScope; from: string; steps: string[] }[];
  /** Things that can kill you on the way (elite areas, enemy guards, deep water...). */
  warnings?: string[];
}

export interface Requirement {
  kind: "key" | "attunement" | "item" | "quest" | "level" | "other";
  name: string;
  itemId?: number;
  /** True = you cannot do the dungeon (or the named part) without it. */
  mandatory: boolean;
  /** What it opens or allows. */
  unlocks: string;
  /** How to obtain it. */
  howToGet: string;
}

export interface Mechanic {
  kind: "escort" | "unlock" | "event" | "item" | "timed" | "puzzle" | "summon" | "environment" | "other";
  title: string;
  description: string;
  /** Route step where this happens. */
  stepId?: string;
  optional?: boolean;
}

export interface QuestReward {
  itemId?: number;
  name: string;
  slot?: string;
  type?: string;
}

export interface Quest {
  /** Quest ID (WoW: Forever). */
  id?: number;
  name: string;
  faction: FactionScope;
  /** Level required to accept. */
  minLevel?: number;
  /** Who/what starts it and where, e.g. "Thom Filch, just outside the entrance". */
  giver: string;
  giverNpcId?: number;
  /** True when the quest is picked up inside the dungeon. */
  startsInside?: boolean;
  shareable?: boolean;
  /** Pre-quests or chain notes, e.g. "Finish 'Nip 'Em in the Bud' first". */
  prerequisite?: string;
  /** Short imperative lines, e.g. "Kill Faldrim Anvilmar". */
  objectives: string[];
  /** Where to hand it in, if not the giver. */
  turnIn?: string;
  xp?: number;
  rewards?: QuestReward[];
  notes?: string;
}

export type StepKind = "entrance" | "travel" | "trash" | "boss" | "event" | "loot" | "exit";

export interface Shortcut {
  kind: "jump" | "swim" | "skip" | "door" | "stealth" | "drop" | "path";
  text: string;
  /** Step id this shortcut leads to, if it skips ahead. */
  toStep?: string;
  /** True if this comes from original-Classic knowledge and is not confirmed for Forever yet. */
  fromClassic?: boolean;
}

export interface StepObjective {
  text: string;
  /** Quest name exactly as in `quests[].name`, when the objective belongs to a quest. */
  quest?: string;
  optional?: boolean;
}

export interface RouteStep {
  /** "s1", "s2", ... unique within the dungeon. */
  id: string;
  /** Short station name shown on the route line, e.g. "Anvilmar's Rest". */
  title: string;
  kind: StepKind;
  /** What to do and which way to go, 1–4 plain sentences. */
  text: string;
  /** Bosses fought in this step (ids from `bosses`). */
  bossIds?: string[];
  /** Quest objectives or to-dos done here — the run checklist is built from these. */
  objectives?: StepObjective[];
  shortcuts?: Shortcut[];
  warnings?: string[];
  /** A side trip you can skip. */
  optional?: boolean;
}

export interface Ability {
  name: string;
  spellId?: number;
  description: string;
  danger: "low" | "medium" | "high";
  /** What to do about it. */
  counter?: string;
}

export interface Boss {
  /** kebab-case, unique within the dungeon, e.g. "faldrim-anvilmar". */
  id: string;
  name: string;
  npcId?: number;
  /** e.g. "16 Elite". */
  level?: string;
  creatureType?: string;
  /** "final" = the last boss; "optional" = skippable; "rare" = may not spawn; "event" = summoned/scripted. */
  kind: "boss" | "optional" | "rare" | "event" | "final";
  /** Where it is, e.g. "Patrols the tomb in Anvilmar's Rest". */
  location: string;
  /** One sentence: what the fight is about. */
  summary: string;
  abilities: Ability[];
  /** Ordered, short strategy bullets. */
  strategy: string[];
  roles?: Partial<Record<Role, string>>;
  /** Adds that come with or during the fight. */
  adds?: string;
  /** How the boss is summoned or triggered, if not just standing there. */
  trigger?: string;
}

export interface Danger {
  name: string;
  npcId?: number;
  where?: string;
  /** Why it is dangerous. */
  threat: string;
  /** What to do about it. */
  counter: string;
}

export interface LootItem {
  itemId: number;
  name: string;
  /** e.g. "Main Hand", "Two-Hand", "Chest", "Back", "Neck", "Finger", "Trinket", "Ranged". */
  slot: string;
  /** e.g. "Mace", "Cloth", "Leather", "Mail", "Plate", "Cloak", "Amulet", "Ring", "Shield". */
  type: string;
  source: {
    kind: "boss" | "trash" | "chest" | "event" | "other";
    /** Boss id from `bosses` when kind = "boss". */
    bossId?: string;
    /** Free label for non-boss sources, e.g. "Trash (world drop)". */
    label?: string;
  };
  note?: string;
}

export interface Tip {
  role: "all" | Role;
  text: string;
  fromClassic?: boolean;
}

export interface SourceRef {
  label: string;
  url: string;
}

/** Item metadata fetched from Wowhead's tooltip API by `scripts/fetch-items.mjs`. */
export interface ItemMeta {
  name: string;
  /** 0 poor, 1 common, 2 uncommon, 3 rare, 4 epic, 5 legendary */
  quality: number;
  icon: string;
  ilvl?: number;
  reqLevel?: number;
  slot?: string;
  type?: string;
  bind?: "BoP" | "BoE" | "BoU" | "Quest";
}
