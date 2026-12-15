import { getAllDungeons } from "@/lib/dungeons";

export type SearchEntry = {
  t: "dungeon" | "boss" | "quest" | "item";
  title: string;
  sub: string;
  href: string;
};

export async function GET() {
  const entries: SearchEntry[] = [];
  for (const d of getAllDungeons()) {
    const base = `/dungeons/${d.slug}`;
    entries.push({ t: "dungeon", title: d.name, sub: `${d.abbr} · Level ${d.levels.min}–${d.levels.max} · ${d.zone}`, href: base });
    for (const b of d.bosses) entries.push({ t: "boss", title: b.name, sub: d.name, href: `${base}#boss-${b.id}` });
    for (const q of d.quests) entries.push({ t: "quest", title: q.name, sub: `${d.name} · ${q.faction === "both" ? "Both factions" : q.faction === "alliance" ? "Alliance" : "Horde"}`, href: `${base}#quests` });
    const seen = new Set<number>();
    for (const l of d.loot) {
      if (seen.has(l.itemId)) continue;
      seen.add(l.itemId);
      const boss = d.bosses.find((b) => b.id === l.source.bossId)?.name ?? l.source.label ?? "Drop";
      entries.push({ t: "item", title: l.name, sub: `${l.slot} ${l.type} · ${boss} · ${d.abbr}`, href: `${base}#loot` });
    }
  }
  return Response.json(entries);
}
