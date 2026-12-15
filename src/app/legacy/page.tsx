import type { Metadata } from "next";
import { LEGACY_GROUPS } from "@/data/legacy";
import { getAllDungeons } from "@/lib/dungeons";
import { SpelunkerTracker } from "@/components/legacy/SpelunkerTracker";

export const metadata: Metadata = {
  title: "Spelunker tracker: Legacy dungeon challenges",
  description:
    "Track the WoW: Forever Novice, Experienced and Master Spelunker Legacy challenges: which boss to kill in every dungeon.",
};

export default function LegacyPage() {
  const existing = getAllDungeons().map((d) => d.slug);
  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6">
      <header className="pb-8 pt-10">
        <p className="kicker text-q4">Legacy challenges</p>
        <h1 className="h-display mt-2 text-4xl font-bold text-parch">Spelunker tracker</h1>
        <p className="mt-4 text-lg leading-relaxed text-parch-2">
          WoW: Forever’s Legacy system gives you 1 Legacy Point for each group of dungeons you complete. To complete a
          dungeon you only need to kill the boss named here, which is usually the last one. Progress counts across your
          account. The Stockade isn’t part of any group.
        </p>
      </header>
      <SpelunkerTracker groups={LEGACY_GROUPS} existing={existing} />
    </div>
  );
}
