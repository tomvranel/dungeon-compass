import {
  KeyRound,
  BadgeCheck,
  Footprints,
  Sparkles,
  Timer,
  Package,
  FastForward,
  Waves,
  ArrowDownToLine,
  GitBranch,
  Star,
  Lock,
  Hourglass,
  Layers,
  TriangleAlert,
  type LucideIcon,
} from "lucide-react";
import type { DungeonTag, FactionScope } from "@/lib/types";
import { cn } from "@/lib/cn";

export const TAG_META: Record<DungeonTag, { label: string; Icon: LucideIcon; hint: string }> = {
  key: { label: "Key", Icon: KeyRound, hint: "A key opens a door or shortcut" },
  attunement: { label: "Attunement", Icon: BadgeCheck, hint: "An attunement is needed" },
  escort: { label: "Escort", Icon: Footprints, hint: "Has an escort event" },
  event: { label: "Event", Icon: Sparkles, hint: "Has a scripted event" },
  timed: { label: "Timed", Icon: Timer, hint: "Part of the run is on a timer" },
  "item-required": { label: "Item needed", Icon: Package, hint: "You need to bring or loot an item to progress" },
  shortcut: { label: "Shortcuts", Icon: FastForward, hint: "Has useful shortcuts" },
  swim: { label: "Swimming", Icon: Waves, hint: "Swimming section or swim shortcut" },
  jump: { label: "Jump-downs", Icon: ArrowDownToLine, hint: "Jump-down shortcuts" },
  "optional-bosses": { label: "Optional bosses", Icon: GitBranch, hint: "Some bosses can be skipped" },
  "rare-spawn": { label: "Rare spawn", Icon: Star, hint: "A rare boss may or may not be up" },
  lockpicking: { label: "Lockpicking", Icon: Lock, hint: "Rogues can open locked doors or chests" },
  long: { label: "Long run", Icon: Hourglass, hint: "Expect 90+ minutes" },
  "multi-wing": { label: "Multi-wing", Icon: Layers, hint: "One wing of a bigger complex" },
  "dangerous-approach": { label: "Risky approach", Icon: TriangleAlert, hint: "The way to the entrance is dangerous" },
};

export function TagChip({ tag, compact = false }: { tag: DungeonTag; compact?: boolean }) {
  const m = TAG_META[tag];
  if (!m) return null;
  return (
    <span className="chip" title={m.hint}>
      <m.Icon className="h-3.5 w-3.5 text-gold" aria-hidden />
      {compact ? <span className="sr-only">{m.label}</span> : m.label}
    </span>
  );
}

export const DIFFICULTY_LABEL = ["", "Very forgiving", "Easy", "Moderate", "Hard", "Brutal"];

export function DifficultyPips({ value, showLabel = false }: { value: number; showLabel?: boolean }) {
  return (
    <span className="inline-flex items-center gap-1.5" title={`New-player difficulty: ${DIFFICULTY_LABEL[value]}`}>
      <span className="flex gap-0.5" aria-hidden>
        {[1, 2, 3, 4, 5].map((i) => (
          <span
            key={i}
            className={cn(
              "h-2 w-2 rotate-45 rounded-[2px]",
              i <= value ? (value >= 4 ? "bg-blood" : value === 3 ? "bg-amber" : "bg-fel") : "bg-stone-3",
            )}
          />
        ))}
      </span>
      <span className={cn(showLabel ? "text-xs text-parch-2" : "sr-only")}>{DIFFICULTY_LABEL[value]}</span>
    </span>
  );
}

export function LevelPill({ min, max, className }: { min: number; max: number; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md border border-gold/40 bg-gold/10 px-2 py-0.5 text-xs font-bold tabular-nums text-gold-2",
        className,
      )}
    >
      {min}–{max}
    </span>
  );
}

export function NewBadge() {
  return (
    <span className="inline-flex items-center gap-1 rounded-md border border-arcane/50 bg-arcane/10 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-arcane">
      <Sparkles className="h-3 w-3" aria-hidden /> New in Forever
    </span>
  );
}

export function FactionBadge({ faction, className }: { faction: FactionScope; className?: string }) {
  if (faction === "both")
    return (
      <span className={cn("inline-flex items-center gap-1 text-[11px] font-semibold text-parch-2", className)}>
        <span className="h-2 w-2 rounded-full bg-gradient-to-r from-alliance to-horde" /> Both
      </span>
    );
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 text-[11px] font-semibold",
        faction === "alliance" ? "text-alliance" : "text-horde",
        className,
      )}
    >
      <span className={cn("h-2 w-2 rounded-full", faction === "alliance" ? "bg-alliance" : "bg-horde")} />
      {faction === "alliance" ? "Alliance" : "Horde"}
    </span>
  );
}
