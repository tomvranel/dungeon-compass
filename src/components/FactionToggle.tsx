"use client";

import { useFaction, useHydrated, type FactionPref } from "@/lib/store";
import { cn } from "@/lib/cn";

const OPTIONS: { value: FactionPref; label: string; short: string; dot: string }[] = [
  { value: "any", label: "Both factions", short: "Both", dot: "bg-gradient-to-r from-alliance to-horde" },
  { value: "alliance", label: "Alliance", short: "Alliance", dot: "bg-alliance" },
  { value: "horde", label: "Horde", short: "Horde", dot: "bg-horde" },
];

export function FactionToggle({ className }: { className?: string }) {
  const [faction, setFaction] = useFaction();
  const hydrated = useHydrated();
  const current = hydrated ? faction : "any";
  return (
    <div
      role="radiogroup"
      aria-label="Your faction"
      title="Your faction: filters quests and travel directions"
      className={cn("flex items-center rounded-lg border border-edge bg-stone p-0.5", className)}
    >
      {OPTIONS.map((o) => (
        <button
          key={o.value}
          role="radio"
          aria-checked={current === o.value}
          aria-label={o.label}
          onClick={() => setFaction(o.value)}
          className={cn(
            "flex items-center gap-1.5 rounded-md px-2 py-1.5 text-xs font-semibold transition-colors sm:px-2.5",
            current === o.value ? "bg-stone-3 text-parch" : "text-dim hover:text-parch-2",
          )}
        >
          <span className={cn("h-2 w-2 rounded-full", o.dot)} />
          <span className={cn(o.value === "any" && "hidden sm:inline")}>{o.short}</span>
        </button>
      ))}
    </div>
  );
}
