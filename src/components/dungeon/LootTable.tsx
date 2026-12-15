"use client";

import { useMemo, useState } from "react";
import type { ItemMeta, LootItem } from "@/lib/types";
import { CLASSES, CLASS_COLORS, usableBy, type WowClass } from "@/lib/classes";
import { useClassPref, useHydrated } from "@/lib/store";
import { ItemLink } from "@/components/ItemLink";
import { cn } from "@/lib/cn";

const GROUPS = {
  all: "All",
  weapons: "Weapons",
  armor: "Armor",
  jewelry: "Neck, rings, trinkets, cloaks",
  other: "Other",
} as const;
type Group = keyof typeof GROUPS;

function groupOf(l: LootItem): Group {
  const t = l.type.toLowerCase();
  const s = l.slot.toLowerCase();
  if (["cloth", "leather", "mail", "plate"].includes(t)) return "armor";
  if (["cloak", "amulet", "ring", "trinket"].includes(t) || ["back", "neck", "finger", "trinket"].includes(s)) return "jewelry";
  if (/hand|ranged|shield|wand|bow|gun|crossbow|thrown|staff|polearm|dagger|sword|axe|mace|fist/.test(`${s} ${t}`)) return "weapons";
  return "other";
}

export function LootTable({
  loot,
  bosses,
  metas,
  maxLevel,
}: {
  loot: LootItem[];
  bosses: { id: string; name: string }[];
  metas: Record<number, ItemMeta>;
  maxLevel: number;
}) {
  const [cls, setCls] = useClassPref();
  const hydrated = useHydrated();
  const myClass = (hydrated ? cls : null) as WowClass | null;
  const [group, setGroup] = useState<Group>("all");
  const [boss, setBoss] = useState<string>("all");

  const sourceName = (l: LootItem) =>
    l.source.bossId ? (bosses.find((b) => b.id === l.source.bossId)?.name ?? l.source.bossId) : (l.source.label ?? l.source.kind);

  const rows = useMemo(
    () =>
      loot.filter(
        (l) =>
          (group === "all" || groupOf(l) === group) &&
          (boss === "all" || (l.source.bossId ?? `src:${l.source.label ?? l.source.kind}`) === boss) &&
          (!myClass || usableBy(myClass, l.slot, l.type, maxLevel)),
      ),
    [loot, group, boss, myClass, maxLevel],
  );

  const sources = useMemo(() => {
    const seen = new Map<string, string>();
    for (const l of loot) {
      const key = l.source.bossId ?? `src:${l.source.label ?? l.source.kind}`;
      if (!seen.has(key)) seen.set(key, sourceName(l));
    }
    return [...seen.entries()];
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loot]);

  return (
    <div>
      <div className="card mb-4 space-y-3 p-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-sm font-semibold text-parch">I play</span>
          <div className="flex flex-wrap gap-1.5">
            <button
              onClick={() => setCls(null)}
              className={cn("chip", !myClass ? "border-gold/60 text-gold-2" : "hover:text-parch")}
              aria-pressed={!myClass}
            >
              Any class
            </button>
            {CLASSES.map((c) => (
              <button
                key={c}
                onClick={() => setCls(c)}
                aria-pressed={myClass === c}
                className={cn("chip", myClass === c ? "border-current" : "opacity-70 hover:opacity-100")}
                style={{ color: CLASS_COLORS[c] }}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex flex-wrap gap-1.5">
            {(Object.keys(GROUPS) as Group[]).map((g) => (
              <button
                key={g}
                onClick={() => setGroup(g)}
                aria-pressed={group === g}
                className={cn("chip", group === g ? "border-gold/60 text-gold-2" : "hover:text-parch")}
              >
                {GROUPS[g]}
              </button>
            ))}
          </div>
          <select
            value={boss}
            onChange={(e) => setBoss(e.target.value)}
            aria-label="Filter by boss"
            className="ml-auto rounded-lg border border-edge bg-stone-2 px-3 py-1.5 text-sm text-parch focus:border-gold/60 focus:outline-none"
          >
            <option value="all">All sources</option>
            {sources.map(([k, name]) => (
              <option key={k} value={k}>
                {name}
              </option>
            ))}
          </select>
        </div>
        {myClass && (
          <p className="text-xs text-dim">
            Showing what a {myClass} can make good use of (best armor type for this level, plus usable weapons). Based on
            Classic weapon and armor rules.
          </p>
        )}
      </div>

      {rows.length === 0 ? (
        <p className="card p-6 text-center text-sm text-dim">Nothing here matches these filters.</p>
      ) : (
        <div className="card overflow-hidden">
          <table className="w-full text-sm">
            <thead className="hidden border-b border-edge bg-stone-2/60 text-left text-xs uppercase tracking-wider text-dim sm:table-header-group">
              <tr>
                <th className="px-4 py-2.5 font-semibold">Item</th>
                <th className="px-4 py-2.5 font-semibold">Slot</th>
                <th className="px-4 py-2.5 font-semibold">Type</th>
                <th className="px-4 py-2.5 font-semibold">Drops from</th>
                <th className="px-4 py-2.5 text-right font-semibold">Req.</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-edge/60">
              {rows.map((l, li) => {
                const m = metas[l.itemId];
                return (
                  <tr key={`${l.itemId}-${l.source.bossId ?? l.source.label ?? l.source.kind}-${li}`} className="flex flex-wrap items-center gap-x-3 gap-y-1 px-4 py-2.5 sm:table-row sm:px-0 sm:py-0">
                    <td className="w-full sm:w-auto sm:px-4 sm:py-2.5">
                      <ItemLink id={l.itemId} name={l.name} meta={m} />
                      {l.note && <p className="mt-0.5 pl-10 text-xs text-dim">{l.note}</p>}
                    </td>
                    <td className="text-xs text-parch-2 sm:px-4 sm:py-2.5 sm:text-sm">{l.slot}</td>
                    <td className="text-xs text-parch-2 sm:px-4 sm:py-2.5 sm:text-sm">{l.type}</td>
                    <td className="text-xs text-dim sm:px-4 sm:py-2.5 sm:text-sm">{sourceName(l)}</td>
                    <td className="ml-auto whitespace-nowrap text-right text-xs tabular-nums text-dim sm:px-4 sm:py-2.5">
                      {m?.reqLevel ? `Lvl ${m.reqLevel}` : m?.ilvl ? `iLvl ${m.ilvl}` : ""}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
      <p className="mt-2 text-xs text-dim">Hover an item for its full tooltip (from Wowhead). Every drop unlocks its look in your transmog collection, even if someone else wins it.</p>
    </div>
  );
}
