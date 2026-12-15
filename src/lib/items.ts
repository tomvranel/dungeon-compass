import type { ItemMeta } from "./types";
import raw from "@/data/items.json";

const items = raw as Record<string, ItemMeta>;

export function itemMeta(id: number | undefined): ItemMeta | undefined {
  if (!id) return undefined;
  return items[String(id)];
}

export const QUALITY_NAMES = ["Poor", "Common", "Uncommon", "Rare", "Epic", "Legendary"] as const;

export const QUALITY_TEXT = [
  "text-q0",
  "text-q1",
  "text-q2",
  "text-q3",
  "text-q4",
  "text-q5",
] as const;

export const QUALITY_BORDER = [
  "border-q0/60",
  "border-q1/50",
  "border-q2/60",
  "border-q3/70",
  "border-q4/70",
  "border-q5/70",
] as const;
