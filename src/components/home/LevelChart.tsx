"use client";

import Link from "next/link";
import type { DungeonSummary } from "@/lib/dungeons";
import { useHydrated, useLevel } from "@/lib/store";
import { cn } from "@/lib/cn";

const MIN = 10;
const MAX = 60;
const pct = (lvl: number) => ((lvl - MIN) / (MAX - MIN)) * 100;
const TICKS = [10, 20, 30, 40, 50, 60];

export function LevelChart({ dungeons }: { dungeons: DungeonSummary[] }) {
  const [level] = useLevel();
  const hydrated = useHydrated();
  const lvl = hydrated ? level : null;

  return (
    <div className="card overflow-hidden p-4 sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-4 text-xs text-dim">
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-5 rounded-sm bg-gradient-to-r from-gold/70 to-gold" /> Classic dungeon
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-5 rounded-sm bg-gradient-to-r from-arcane/70 to-arcane" /> New in Forever
          </span>
          {lvl && (
            <span className="flex items-center gap-1.5">
              <span className="h-3 w-0.5 bg-parch" /> You (level {lvl})
            </span>
          )}
        </div>
      </div>

      <div className="relative">
        {/* grid + axis */}
        <div className="pointer-events-none absolute inset-y-0 left-[9.5rem] right-0 sm:left-[13rem]" aria-hidden>
          {TICKS.map((t) => (
            <div key={t} className="absolute inset-y-0 border-l border-edge/50" style={{ left: `${pct(t)}%` }} />
          ))}
          {lvl && lvl >= MIN && lvl <= MAX && (
            <div className="absolute inset-y-0 z-10 w-0.5 bg-parch/90 shadow-[0_0_12px_rgba(239,230,214,0.6)]" style={{ left: `${pct(lvl)}%` }} />
          )}
        </div>

        <ul className="relative space-y-1">
          {dungeons.map((d) => {
            const inRange = lvl ? lvl >= d.min && lvl <= d.max : true;
            return (
              <li key={d.slug}>
                <Link
                  href={`/dungeons/${d.slug}`}
                  className={cn(
                    "group flex items-center rounded-md transition-opacity hover:bg-stone-2/60",
                    !inRange && "opacity-35 hover:opacity-100",
                  )}
                >
                  <span className="w-[9.5rem] shrink-0 truncate pr-3 text-right text-xs font-medium text-parch-2 group-hover:text-parch sm:w-[13rem] sm:text-sm" title={d.name}>
                    {d.shortName}
                  </span>
                  <span className="relative h-6 flex-1">
                    <span
                      className={cn(
                        "absolute top-1 flex h-4 items-center justify-between rounded px-1.5 text-[10px] font-bold tabular-nums text-ink shadow-sm transition-[filter] group-hover:brightness-125",
                        d.isNew ? "bg-gradient-to-r from-arcane/70 to-arcane" : "bg-gradient-to-r from-gold/70 to-gold",
                      )}
                      style={{
                        left: `min(${pct(d.min)}%, calc(100% - 2.6rem))`,
                        width: `max(2.6rem, ${pct(d.max) - pct(d.min)}%)`,
                      }}
                    >
                      <span>{d.min}</span>
                      <span>{d.max}</span>
                    </span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="relative ml-[9.5rem] mt-2 h-5 sm:ml-[13rem]" aria-hidden>
          {TICKS.map((t) => (
            <span key={t} className="absolute -translate-x-1/2 text-[11px] font-semibold tabular-nums text-dim" style={{ left: `${pct(t)}%` }}>
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
