/**
 * Validates every dungeon file in src/data/dungeons for internal consistency.
 * Run: node scripts/validate-data.ts [slug ...]
 * Exits 1 on errors; prints warnings too.
 */
import { readdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import type { Dungeon } from "../src/lib/types.ts";

const dir = join(dirname(fileURLToPath(import.meta.url)), "..", "src", "data", "dungeons");
const only = process.argv.slice(2);
const files = readdirSync(dir).filter((f) => f.endsWith(".ts") && f !== "index.ts" && (only.length === 0 || only.includes(f.replace(/\.ts$/, ""))));

let errors = 0;
let warnings = 0;
const err = (s: string, m: string) => { errors++; console.log(`  ✗ [${s}] ${m}`); };
const warn = (s: string, m: string) => { warnings++; console.log(`  ! [${s}] ${m}`); };

const STEP_KINDS = ["entrance", "travel", "trash", "boss", "event", "loot", "exit"];
const BOSS_KINDS = ["boss", "optional", "rare", "event", "final"];

for (const file of files.sort()) {
  const slug = file.replace(/\.ts$/, "");
  let d: Dungeon;
  try {
    d = (await import(pathToFileURL(join(dir, file)).href)).default as Dungeon;
  } catch (e) {
    err(slug, `failed to import: ${(e as Error).message}`);
    continue;
  }
  console.log(`${slug}: ${d.route?.length ?? 0} steps, ${d.bosses?.length ?? 0} bosses, ${d.quests?.length ?? 0} quests, ${d.loot?.length ?? 0} loot`);
  if (d.slug !== slug) err(slug, `slug "${d.slug}" does not match file name`);
  if (!(d.levels.min <= d.levels.max)) err(slug, `levels min > max`);
  for (const k of ["route", "bosses", "atAGlance", "sources"] as const) if (!d[k]?.length) err(slug, `${k} is empty`);
  if (!d.gettingThere?.routes?.length) err(slug, `gettingThere.routes is empty`);

  const stepIds = new Set<string>();
  for (const s of d.route) {
    if (stepIds.has(s.id)) err(slug, `duplicate step id ${s.id}`);
    stepIds.add(s.id);
    if (!STEP_KINDS.includes(s.kind)) err(slug, `step ${s.id} has bad kind "${s.kind}"`);
    if (s.text.length > 700) warn(slug, `step ${s.id} text is long (${s.text.length} chars)`);
  }
  const bossIds = new Set<string>();
  for (const b of d.bosses) {
    if (bossIds.has(b.id)) err(slug, `duplicate boss id ${b.id}`);
    bossIds.add(b.id);
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(b.id)) err(slug, `boss id "${b.id}" is not kebab-case`);
    if (!BOSS_KINDS.includes(b.kind)) err(slug, `boss ${b.id} has bad kind "${b.kind}"`);
    if (!b.abilities?.length && !b.strategy?.length) warn(slug, `boss ${b.id} has no abilities and no strategy`);
  }
  if (!d.bosses.some((b) => b.kind === "final")) warn(slug, `no boss has kind "final"`);
  const questNames = new Set(d.quests.map((q) => q.name));
  const bossInSteps = new Set<string>();
  for (const s of d.route) {
    for (const b of s.bossIds ?? []) { if (!bossIds.has(b)) err(slug, `step ${s.id} references unknown boss "${b}"`); bossInSteps.add(b); }
    for (const o of s.objectives ?? []) if (o.quest && !questNames.has(o.quest)) err(slug, `step ${s.id} objective references unknown quest "${o.quest}"`);
    for (const sc of s.shortcuts ?? []) if (sc.toStep && !stepIds.has(sc.toStep)) err(slug, `step ${s.id} shortcut points to unknown step "${sc.toStep}"`);
  }
  for (const b of d.bosses) if (!bossInSteps.has(b.id)) warn(slug, `boss ${b.id} is not placed in any route step`);
  for (const m of d.mechanics) if (m.stepId && !stepIds.has(m.stepId)) err(slug, `mechanic "${m.title}" references unknown step "${m.stepId}"`);
  for (const q of d.quests) {
    if (!q.objectives?.length) err(slug, `quest "${q.name}" has no objectives`);
    if (!["alliance", "horde", "both"].includes(q.faction)) err(slug, `quest "${q.name}" has bad faction`);
  }
  const seenItems = new Set<string>();
  for (const l of d.loot) {
    if (!Number.isInteger(l.itemId) || l.itemId <= 0) err(slug, `loot "${l.name}" has bad itemId`);
    const key = `${l.itemId}:${l.source.bossId ?? l.source.label ?? l.source.kind}`;
    if (seenItems.has(key)) warn(slug, `loot "${l.name}" listed twice for the same source`);
    seenItems.add(key);
    if (l.source.kind === "boss" && (!l.source.bossId || !bossIds.has(l.source.bossId))) err(slug, `loot "${l.name}" has unknown bossId "${l.source.bossId}"`);
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(d.updated)) err(slug, `updated must be YYYY-MM-DD`);
}
console.log(`\n${files.length} dungeon file(s): ${errors} error(s), ${warnings} warning(s)`);
process.exit(errors ? 1 : 0);
