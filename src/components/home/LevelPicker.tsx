"use client";

import Link from "next/link";
import { Minus, Plus, Swords, ArrowRight } from "lucide-react";
import type { DungeonSummary } from "@/lib/dungeons";
import { useFaction, useHydrated, useLevel } from "@/lib/store";
import { cn } from "@/lib/cn";

/** Dungeons for your own faction's city are hard to reach for the other side at that level. */
const ENEMY_CITY: Record<string, "alliance" | "horde"> = {
  "hall-of-thanes": "alliance",
  stockade: "alliance",
  "ragefire-chasm": "horde",
  "ruins-of-lordaeron": "horde",
};

export function LevelPicker({ dungeons }: { dungeons: DungeonSummary[] }) {
  const [level, setLevel] = useLevel();
  const [faction] = useFaction();
  const hydrated = useHydrated();
  const lvl = hydrated ? level : null;

  const set = (n: number) => setLevel(Math.max(10, Math.min(60, Math.round(n))));

  const fits = lvl
    ? dungeons
        .filter((d) => lvl >= d.min && lvl <= d.max)
        .map((d) => {
          const home = ENEMY_CITY[d.slug];
          const awkward = faction !== "any" && home && home !== faction;
          const quests = faction === "horde" ? d.questsHorde : faction === "alliance" ? d.questsAlliance : Math.max(d.questsAlliance, d.questsHorde);
          // Prefer dungeons you're in the lower-middle of the range for, with quests for you.
          const sweet = (d.min + d.max) / 2 - 1;
          return { d, awkward, quests, rank: Math.abs(lvl - sweet) + (awkward ? 20 : 0) - Math.min(quests, 6) * 0.4 };
        })
        .sort((a, b) => a.rank - b.rank)
    : [];
  const soon = lvl ? dungeons.filter((d) => d.min > lvl && d.min <= lvl + 5).slice(0, 4) : [];

  return (
    <div className="card p-4 sm:p-5">
      <div className="flex flex-wrap items-center gap-3">
        <label htmlFor="lvl" className="text-sm font-semibold text-parch">
          Your level
        </label>
        <div className="flex items-center rounded-lg border border-edge bg-night">
          <button className="p-2 text-dim hover:text-parch" onClick={() => set((lvl ?? 20) - 1)} aria-label="Lower level">
            <Minus className="h-4 w-4" />
          </button>
          <input
            id="lvl"
            type="number"
            inputMode="numeric"
            min={10}
            max={60}
            placeholder="?"
            value={lvl ?? ""}
            onChange={(e) => (e.target.value === "" ? setLevel(null) : set(Number(e.target.value)))}
            className="w-14 bg-transparent text-center text-lg font-bold tabular-nums text-gold-2 [appearance:textfield] focus:outline-none [&::-webkit-inner-spin-button]:appearance-none"
          />
          <button className="p-2 text-dim hover:text-parch" onClick={() => set((lvl ?? 19) + 1)} aria-label="Raise level">
            <Plus className="h-4 w-4" />
          </button>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {[15, 25, 35, 45, 55, 60].map((n) => (
            <button
              key={n}
              onClick={() => set(n)}
              className={cn("chip hover:border-edge-2 hover:text-parch", lvl === n && "border-gold/60 text-gold-2")}
            >
              {n}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 min-h-[4.5rem]">
        {!lvl && (
          <p className="text-sm text-dim">
            Enter your level to see which dungeons fit you right now. The faction switch at the top tailors quests and
            travel directions.
          </p>
        )}
        {lvl && fits.length === 0 && <p className="text-sm text-dim">No dungeon is listed for level {lvl} yet. Keep questing!</p>}
        {lvl && fits.length > 0 && (
          <>
            <p className="kicker mb-2 flex items-center gap-1.5">
              <Swords className="h-3.5 w-3.5" /> Good picks at level {lvl}
            </p>
            <ul className="flex flex-wrap gap-2">
              {fits.slice(0, 8).map(({ d, awkward, quests }) => (
                <li key={d.slug}>
                  <Link
                    href={`/dungeons/${d.slug}`}
                    className={cn(
                      "group flex items-center gap-2 rounded-lg border px-3 py-2 text-sm transition-colors",
                      awkward ? "border-edge bg-stone/50 text-dim" : "border-edge-2 bg-stone-2 text-parch hover:border-gold/60",
                    )}
                    title={awkward ? "Deep in enemy territory for your faction" : undefined}
                  >
                    <span className="font-semibold">{d.name}</span>
                    <span className="text-xs tabular-nums text-dim">
                      {d.min}–{d.max}
                    </span>
                    {quests > 0 && <span className="text-xs text-amber">{quests} quests</span>}
                    {awkward && <span className="text-[10px] uppercase text-horde">enemy city</span>}
                  </Link>
                </li>
              ))}
            </ul>
            {soon.length > 0 && (
              <p className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-dim">
                <ArrowRight className="h-3.5 w-3.5" /> Coming up:
                {soon.map((d) => (
                  <Link key={d.slug} href={`/dungeons/${d.slug}`} className="hover:text-parch">
                    {d.name} ({d.min})
                  </Link>
                ))}
              </p>
            )}
          </>
        )}
      </div>
    </div>
  );
}
