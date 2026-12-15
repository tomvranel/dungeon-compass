"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Search, Skull, ScrollText, Clock, MapPin } from "lucide-react";
import type { DungeonSummary } from "@/lib/dungeons";
import type { DungeonTag } from "@/lib/types";
import { useFaction, useHydrated, useLevel } from "@/lib/store";
import { DifficultyPips, LevelPill, NewBadge, TAG_META } from "@/components/Badges";
import { cn } from "@/lib/cn";

type Continent = "all" | "Eastern Kingdoms" | "Kalimdor";

export function DungeonBrowser({ dungeons }: { dungeons: DungeonSummary[] }) {
  const [query, setQuery] = useState("");
  const [continent, setContinent] = useState<Continent>("all");
  const [onlyNew, setOnlyNew] = useState(false);
  const [onlyMyLevel, setOnlyMyLevel] = useState(false);
  const [faction] = useFaction();
  const [level] = useLevel();
  const hydrated = useHydrated();
  const fac = hydrated ? faction : "any";
  const lvl = hydrated ? level : null;

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    return dungeons.filter((d) => {
      if (continent !== "all" && d.continent !== continent) return false;
      if (onlyNew && !d.isNew) return false;
      if (onlyMyLevel && lvl && !(lvl >= d.min && lvl <= d.max)) return false;
      if (q && !`${d.name} ${d.abbr} ${d.zone} ${d.complex ?? ""}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [dungeons, query, continent, onlyNew, onlyMyLevel, lvl]);

  return (
    <div>
      <div className="mb-5 flex flex-col gap-3 lg:flex-row lg:items-center">
        <div className="relative lg:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-dim" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter by name, zone or abbreviation"
            aria-label="Filter dungeons"
            className="w-full rounded-lg border border-edge bg-stone py-2 pl-9 pr-3 text-sm text-parch placeholder:text-dim focus:border-gold/60 focus:outline-none"
          />
        </div>
        <div className="no-scrollbar -mx-1 flex gap-1.5 overflow-x-auto px-1">
          {(["all", "Eastern Kingdoms", "Kalimdor"] as const).map((c) => (
            <button
              key={c}
              onClick={() => setContinent(c)}
              className={cn("chip whitespace-nowrap", continent === c ? "border-gold/60 text-gold-2" : "hover:text-parch")}
              aria-pressed={continent === c}
            >
              {c === "all" ? "All continents" : c}
            </button>
          ))}
          <button
            onClick={() => setOnlyNew((v) => !v)}
            className={cn("chip whitespace-nowrap", onlyNew ? "border-arcane/60 text-arcane" : "hover:text-parch")}
            aria-pressed={onlyNew}
          >
            New in Forever
          </button>
          <button
            onClick={() => setOnlyMyLevel((v) => !v)}
            disabled={!lvl}
            title={lvl ? undefined : "Set your level above first"}
            className={cn("chip whitespace-nowrap disabled:opacity-40", onlyMyLevel && lvl ? "border-gold/60 text-gold-2" : "hover:text-parch")}
            aria-pressed={onlyMyLevel}
          >
            Fits my level{lvl ? ` (${lvl})` : ""}
          </button>
        </div>
        <span className="text-xs text-dim lg:ml-auto">{list.length} of {dungeons.length}</span>
      </div>

      <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {list.map((d) => {
          const quests = fac === "alliance" ? d.questsAlliance : fac === "horde" ? d.questsHorde : Math.max(d.questsAlliance, d.questsHorde);
          return (
            <li key={d.slug}>
              <Link href={`/dungeons/${d.slug}`} className="card card-hover group flex h-full flex-col p-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    {d.complex && <p className="kicker mb-0.5 truncate">{d.complex}</p>}
                    <h3 className="h-display text-lg font-semibold leading-snug text-parch group-hover:text-gold-2">{d.name}</h3>
                    <p className="mt-0.5 flex items-center gap-1 text-xs text-dim">
                      <MapPin className="h-3 w-3" /> {d.zone} · {d.abbr}
                    </p>
                  </div>
                  <LevelPill min={d.min} max={d.max} className="shrink-0" />
                </div>
                <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-parch-2">{d.summary}</p>
                <div className="mt-auto flex flex-wrap items-center gap-x-3 gap-y-2 pt-4 text-xs text-dim">
                  {d.isNew && <NewBadge />}
                  <span className="flex items-center gap-1" title="Bosses">
                    <Skull className="h-3.5 w-3.5" /> {d.bosses}
                  </span>
                  <span className="flex items-center gap-1" title={fac === "any" ? "Quests" : `Quests for ${fac}`}>
                    <ScrollText className="h-3.5 w-3.5" /> {quests}
                  </span>
                  {d.estMinutes && (
                    <span className="flex items-center gap-1" title="Typical run time">
                      <Clock className="h-3.5 w-3.5" /> {d.estMinutes[0]}–{d.estMinutes[1]}m
                    </span>
                  )}
                  <DifficultyPips value={d.difficulty} />
                  <span className="flex gap-1">
                    {(d.tags as DungeonTag[])
                      .filter((t) => ["key", "attunement", "escort", "event", "timed", "item-required", "swim", "jump"].includes(t))
                      .slice(0, 4)
                      .map((t) => {
                        const m = TAG_META[t];
                        return m ? (
                          <span key={t} title={m.label}>
                            <m.Icon className="h-3.5 w-3.5 text-gold/80" aria-label={m.label} />
                          </span>
                        ) : null;
                      })}
                  </span>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
      {list.length === 0 && <p className="py-10 text-center text-sm text-dim">No dungeon matches these filters.</p>}
    </div>
  );
}
