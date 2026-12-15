import {
  DoorOpen,
  Footprints,
  Swords,
  Skull,
  Sparkles,
  Gem,
  Flag,
  ArrowDownToLine,
  Waves,
  FastForward,
  KeyRound,
  EyeOff,
  ArrowDown,
  Route,
  type LucideIcon,
} from "lucide-react";
import type { Shortcut, StepKind } from "@/lib/types";

export const STEP_ICON: Record<StepKind, LucideIcon> = {
  entrance: DoorOpen,
  travel: Footprints,
  trash: Swords,
  boss: Skull,
  event: Sparkles,
  loot: Gem,
  exit: Flag,
};

export const STEP_LABEL: Record<StepKind, string> = {
  entrance: "Entrance",
  travel: "Move on",
  trash: "Trash",
  boss: "Boss",
  event: "Event",
  loot: "Loot",
  exit: "Exit",
};

export const SHORTCUT_META: Record<Shortcut["kind"], { Icon: LucideIcon; label: string }> = {
  jump: { Icon: ArrowDownToLine, label: "Jump down" },
  swim: { Icon: Waves, label: "Swim" },
  skip: { Icon: FastForward, label: "Skip" },
  door: { Icon: KeyRound, label: "Door / key" },
  stealth: { Icon: EyeOff, label: "Sneak past" },
  drop: { Icon: ArrowDown, label: "Drop down" },
  path: { Icon: Route, label: "Shortcut path" },
};
