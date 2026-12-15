/** Class usability rules for the loot filter (based on Classic proficiencies). */
export const CLASSES = [
  "Warrior",
  "Paladin",
  "Hunter",
  "Rogue",
  "Priest",
  "Shaman",
  "Mage",
  "Warlock",
  "Druid",
] as const;
export type WowClass = (typeof CLASSES)[number];

export const CLASS_COLORS: Record<WowClass, string> = {
  Warrior: "#C69B6D",
  Paladin: "#F48CBA",
  Hunter: "#AAD372",
  Rogue: "#FFF468",
  Priest: "#FFFFFF",
  Shaman: "#0070DD",
  Mage: "#3FC7EB",
  Warlock: "#8788EE",
  Druid: "#FF7C0A",
};

type Rule = {
  armor: string[];
  /** Armor types that only become the class's best type from level 40. */
  armorAt40?: string[];
  oneHand: string[];
  twoHand: string[];
  ranged: string[];
  offHand: string[];
};

const RULES: Record<WowClass, Rule> = {
  Warrior: {
    armor: ["Mail"],
    armorAt40: ["Plate"],
    oneHand: ["Axe", "Dagger", "Fist Weapon", "Mace", "Sword"],
    twoHand: ["Axe", "Mace", "Sword", "Polearm", "Staff"],
    ranged: ["Bow", "Crossbow", "Gun", "Thrown"],
    offHand: ["Shield"],
  },
  Paladin: {
    armor: ["Mail"],
    armorAt40: ["Plate"],
    oneHand: ["Axe", "Mace", "Sword"],
    twoHand: ["Axe", "Mace", "Sword", "Polearm"],
    ranged: ["Libram", "Relic"],
    offHand: ["Shield"],
  },
  Hunter: {
    armor: ["Leather"],
    armorAt40: ["Mail"],
    oneHand: ["Axe", "Dagger", "Fist Weapon", "Sword"],
    twoHand: ["Axe", "Sword", "Polearm", "Staff"],
    ranged: ["Bow", "Crossbow", "Gun", "Thrown"],
    offHand: [],
  },
  Rogue: {
    armor: ["Leather"],
    oneHand: ["Dagger", "Fist Weapon", "Mace", "Sword"],
    twoHand: [],
    ranged: ["Bow", "Crossbow", "Gun", "Thrown"],
    offHand: [],
  },
  Priest: {
    armor: ["Cloth"],
    oneHand: ["Dagger", "Mace"],
    twoHand: ["Staff"],
    ranged: ["Wand"],
    offHand: ["Held In Off-hand", "Off-hand", "Miscellaneous"],
  },
  Shaman: {
    armor: ["Leather"],
    armorAt40: ["Mail"],
    oneHand: ["Axe", "Dagger", "Fist Weapon", "Mace"],
    twoHand: ["Axe", "Mace", "Staff"],
    ranged: ["Totem", "Relic"],
    offHand: ["Shield", "Held In Off-hand", "Off-hand", "Miscellaneous"],
  },
  Mage: {
    armor: ["Cloth"],
    oneHand: ["Dagger", "Sword"],
    twoHand: ["Staff"],
    ranged: ["Wand"],
    offHand: ["Held In Off-hand", "Off-hand", "Miscellaneous"],
  },
  Warlock: {
    armor: ["Cloth"],
    oneHand: ["Dagger", "Sword"],
    twoHand: ["Staff"],
    ranged: ["Wand"],
    offHand: ["Held In Off-hand", "Off-hand", "Miscellaneous"],
  },
  Druid: {
    armor: ["Leather"],
    oneHand: ["Dagger", "Fist Weapon", "Mace"],
    twoHand: ["Mace", "Staff"],
    ranged: ["Idol", "Relic"],
    offHand: ["Held In Off-hand", "Off-hand", "Miscellaneous"],
  },
};

const ARMOR = ["Cloth", "Leather", "Mail", "Plate"];
const ANYONE = ["Cloak", "Amulet", "Neck", "Ring", "Finger", "Trinket", "Back"];

function norm(s: string) {
  return s.trim().toLowerCase().replace(/-/g, " ").replace(/\s+/g, " ");
}

/**
 * Can `cls` make good use of an item with this slot/type?
 * Armor counts only when it's the class's best armor type for the dungeon level
 * (hunters/shamans → mail and warriors/paladins → plate from level 40).
 */
export function usableBy(cls: WowClass, slot: string, type: string, dungeonMaxLevel: number): boolean {
  const r = RULES[cls];
  const t = norm(type);
  const s = norm(slot);
  if (ANYONE.some((x) => norm(x) === t) || ["back", "neck", "finger", "trinket"].includes(s)) return true;
  if (ARMOR.some((a) => norm(a) === t)) {
    const best = dungeonMaxLevel >= 40 && r.armorAt40 ? [...r.armor, ...r.armorAt40] : r.armor;
    // From 40, hybrid classes prefer the upgraded type; still show both near the threshold.
    return best.some((a) => norm(a) === t);
  }
  const has = (list: string[]) => list.some((x) => norm(x) === t);
  if (s.includes("two hand")) return has(r.twoHand);
  if (s.includes("ranged") || s.includes("relic") || ["wand", "bow", "gun", "crossbow", "thrown", "idol", "totem", "libram"].includes(t))
    return has(r.ranged);
  if (s.includes("off hand") || s.includes("held in")) return has(r.offHand) || has(r.oneHand);
  if (t === "shield") return r.offHand.includes("Shield");
  if (s.includes("main hand") || s.includes("one hand")) return has(r.oneHand);
  // Unknown slot: don't hide it.
  return true;
}
