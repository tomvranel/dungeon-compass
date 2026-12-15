/**
 * Fetches item metadata (name, quality, icon, item level, required level, slot, type, binding)
 * for every item referenced by the dungeon data, using Wowhead's public tooltip API
 * (WoW: Forever = dataEnv 16). Results are cached in src/data/items.json, so only new IDs are fetched.
 * Also reports IDs whose Wowhead name doesn't match the name in our data (likely a wrong ID).
 *
 * Run: node scripts/fetch-items.ts            (fetch missing)
 *      node scripts/fetch-items.ts --refresh  (refetch everything)
 */
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import type { Dungeon, ItemMeta } from "../src/lib/types.ts";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dir = join(root, "src", "data", "dungeons");
const outFile = join(root, "src", "data", "items.json");
const refresh = process.argv.includes("--refresh");

const wanted = new Map<number, { name: string; where: string }>();
for (const f of readdirSync(dir).filter((f) => f.endsWith(".ts") && f !== "index.ts")) {
  const d = (await import(pathToFileURL(join(dir, f)).href)).default as Dungeon;
  const add = (id: number | undefined, name: string, where: string) => {
    if (id && !wanted.has(id)) wanted.set(id, { name, where: `${d.slug}: ${where}` });
  };
  d.loot.forEach((l) => add(l.itemId, l.name, "loot"));
  d.quests.forEach((q) => q.rewards?.forEach((r) => add(r.itemId, r.name, `reward of ${q.name}`)));
  d.requirements.forEach((r) => add(r.itemId, r.name, "requirement"));
}

const cache: Record<string, ItemMeta> = JSON.parse(readFileSync(outFile, "utf8") || "{}");
const todo = [...wanted.keys()].filter((id) => refresh || !cache[id]);
console.log(`${wanted.size} items referenced, ${todo.length} to fetch`);

const strip = (s: string) => s.replace(/<!--[\s\S]*?-->/g, "").replace(/<[^>]+>/g, "").replace(/&nbsp;/g, " ").trim();

function parse(json: { name: string; quality: number; icon: string; tooltip: string }): ItemMeta {
  const t = json.tooltip ?? "";
  const meta: ItemMeta = { name: json.name, quality: json.quality, icon: json.icon };
  const ilvl = t.match(/<!--ilvl-->(\d+)/);
  if (ilvl) meta.ilvl = Number(ilvl[1]);
  const req = t.match(/Requires Level (?:<!--rlvl-->)?(\d+)/);
  if (req) meta.reqLevel = Number(req[1]);
  const st = t.match(/<table width="100%"><tr><td>([\s\S]*?)<\/td><th[^>]*>([\s\S]*?)<\/th>/);
  if (st) {
    meta.slot = strip(st[1]);
    meta.type = strip(st[2]);
  }
  if (/Binds when picked up/.test(t)) meta.bind = "BoP";
  else if (/Binds when equipped/.test(t)) meta.bind = "BoE";
  else if (/Binds when used/.test(t)) meta.bind = "BoU";
  else if (/Quest Item/.test(t)) meta.bind = "Quest";
  return meta;
}

const missing: number[] = [];
let i = 0;
async function worker() {
  while (i < todo.length) {
    const id = todo[i++];
    try {
      const res = await fetch(`https://nether.wowhead.com/tooltip/item/${id}?dataEnv=16&locale=0`, {
        headers: { "User-Agent": "dungeon-compass item metadata script" },
      });
      if (!res.ok) {
        missing.push(id);
        continue;
      }
      const json = await res.json();
      if (!json?.name) {
        missing.push(id);
        continue;
      }
      cache[id] = parse(json);
    } catch {
      missing.push(id);
    }
    await new Promise((r) => setTimeout(r, 120));
  }
}
await Promise.all([worker(), worker(), worker(), worker()]);

const sorted = Object.fromEntries(Object.entries(cache).sort((a, b) => Number(a[0]) - Number(b[0])));
writeFileSync(outFile, JSON.stringify(sorted, null, 1) + "\n");

// Ignore quantities ("12 Iron Bars", "Potion (x5)") and simple plurals when comparing names.
const norm = (s: string) =>
  s
    .toLowerCase()
    .replace(/[’']/g, "'")
    .replace(/^\d+\s*x?\s+/, "")
    .replace(/\(x?\d+\)/g, "")
    .replace(/[^a-z0-9']+/g, " ")
    .trim()
    .replace(/s$/, "");
let mismatches = 0;
for (const [id, w] of wanted) {
  const m = cache[id];
  if (m && norm(m.name) !== norm(w.name)) {
    mismatches++;
    console.log(`  ≠ ${id}: data says "${w.name}", Wowhead says "${m.name}"  (${w.where})`);
  }
}
for (const id of missing) console.log(`  ? ${id}: not found on Wowhead Forever (${wanted.get(id)?.name}, ${wanted.get(id)?.where})`);
console.log(`saved ${Object.keys(sorted).length} items · ${missing.length} not found · ${mismatches} name mismatches`);
