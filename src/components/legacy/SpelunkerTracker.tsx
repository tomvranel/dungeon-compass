"use client";

import Link from "next/link";
import { Check, Trophy, RotateCcw } from "lucide-react";
import type { LegacyGroup } from "@/data/legacy";
import { useHydrated, useStore } from "@/lib/store";
import { cn } from "@/lib/cn";

export function SpelunkerTracker({ groups, existing }: { groups: LegacyGroup[]; existing: string[] }) {
  const [done, setDone] = useStore<string[]>("dc:legacy", []);
  const hydrated = useHydrated();
  const d = hydrated ? done : [];
  const toggle = (slug: string) => setDone((prev) => (prev.includes(slug) ? prev.filter((x) => x !== slug) : [...prev, slug]));
  const entryDone = (e: LegacyGroup["entries"][number]) => e.options.some((o) => d.includes(o.slug));
  const points = groups.filter((g) => g.entries.every(entryDone)).length;

  return (
    <div className="space-y-6">
      <div className="card flex flex-wrap items-center justify-between gap-4 p-5">
        <div className="flex items-center gap-3">
          <Trophy className="h-8 w-8 text-q4" />
          <div>
            <p className="text-2xl font-bold tabular-nums text-parch">
              {points} <span className="text-base font-semibold text-dim">/ 3 Legacy Points from dungeons</span>
            </p>
            <p className="text-sm text-dim">Ticks are saved in this browser only.</p>
          </div>
        </div>
        {d.length > 0 && (
          <button onClick={() => setDone([])} className="btn-ghost text-xs">
            <RotateCcw className="h-3.5 w-3.5" /> Clear all
          </button>
        )}
      </div>

      {groups.map((g) => {
        const count = g.entries.filter(entryDone).length;
        const complete = count === g.entries.length;
        return (
          <section key={g.id} className={cn("card overflow-hidden", complete && "border-q4/50")}>
            <header className="flex flex-wrap items-center justify-between gap-3 border-b border-edge bg-stone-2/50 px-5 py-4">
              <div>
                <h2 className="h-display text-xl font-semibold text-parch">{g.name}</h2>
                <p className="text-sm text-dim">{g.blurb}</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="h-2 w-32 overflow-hidden rounded-full bg-stone-3">
                  <div className={cn("h-full rounded-full", complete ? "bg-q4" : "bg-gold")} style={{ width: `${(count / g.entries.length) * 100}%` }} />
                </div>
                <span className={cn("text-sm font-bold tabular-nums", complete ? "text-q4" : "text-parch-2")}>
                  {count}/{g.entries.length}
                </span>
              </div>
            </header>
            <ul className="divide-y divide-edge/60">
              {g.entries.map((e, ei) => (
                <li key={ei} className="flex flex-wrap items-center gap-x-4 gap-y-2 px-5 py-3">
                  {e.options.map((o, oi) => {
                    const checked = d.includes(o.slug);
                    return (
                      <div key={o.slug} className="flex items-center gap-3">
                        {oi > 0 && <span className="text-xs font-semibold uppercase text-dim">or</span>}
                        <button
                          onClick={() => toggle(o.slug)}
                          aria-pressed={checked}
                          aria-label={`${checked ? "Unmark" : "Mark"} ${o.boss} in ${o.name} as killed`}
                          className={cn(
                            "flex h-6 w-6 shrink-0 items-center justify-center rounded-md border-2 transition-colors",
                            checked ? "border-q4 bg-q4/20 text-q4" : "border-edge-2 hover:border-gold/70",
                          )}
                        >
                          {checked && <Check className="h-4 w-4" />}
                        </button>
                        <span className="text-sm">
                          {existing.includes(o.slug) ? (
                            <Link href={`/dungeons/${o.slug}`} className={cn("font-semibold hover:underline", checked ? "text-dim line-through" : "text-parch")}>
                              {o.name}
                            </Link>
                          ) : (
                            <span className={cn("font-semibold", checked ? "text-dim line-through" : "text-parch")}>{o.name}</span>
                          )}
                          <span className="text-dim">: kill {o.boss}</span>
                        </span>
                      </div>
                    );
                  })}
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
