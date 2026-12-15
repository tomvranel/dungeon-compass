import Link from "next/link";
import { Route, ScrollText, Skull, Gem, Footprints, BookOpen } from "lucide-react";
import { getAllDungeons, toSummary } from "@/lib/dungeons";
import { LevelPicker } from "@/components/home/LevelPicker";
import { LevelChart } from "@/components/home/LevelChart";
import { DungeonBrowser } from "@/components/home/DungeonBrowser";

const FEATURES = [
  { Icon: Footprints, title: "Getting there", text: "Step-by-step travel for Alliance and Horde, with entrance coordinates." },
  { Icon: Route, title: "The route", text: "Every room in order, with shortcuts, jump-downs and swims marked." },
  { Icon: ScrollText, title: "Objectives on the way", text: "Quest goals pinned to the exact spot you finish them." },
  { Icon: Skull, title: "What kills you", text: "Boss and trash mechanics, rated by danger, with the fix." },
  { Icon: Gem, title: "Loot", text: "Every drop, filterable by your class, with hover tooltips." },
];

export default function Home() {
  const dungeons = getAllDungeons().map(toSummary);
  const newCount = dungeons.filter((d) => d.isNew).length;

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6">
      <section className="grid items-center gap-8 pb-10 pt-10 sm:pt-14 lg:grid-cols-[1.05fr_1fr] lg:gap-12">
        <div>
          <p className="kicker text-gold/80">World of Warcraft: Forever dungeon guide</p>
          <h1 className="h-display mt-3 text-4xl font-bold leading-[1.1] text-parch sm:text-5xl">
            Know the dungeon <span className="text-gold">before you pull.</span>
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-parch-2">
            Routes, shortcuts, quest objectives, boss mechanics and loot for all {dungeons.length} dungeons, including
            the {newCount} new ones. Written for players running them for the first time.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#dungeons" className="btn-primary">
              Browse dungeons
            </a>
            <Link href="/basics" className="btn-ghost">
              <BookOpen className="h-4 w-4" /> New to dungeons? Start here
            </Link>
          </div>
        </div>
        <LevelPicker dungeons={dungeons} />
      </section>

      <section aria-label="What each guide covers" className="grid gap-3 pb-12 sm:grid-cols-2 lg:grid-cols-5">
        {FEATURES.map((f) => (
          <div key={f.title} className="rounded-xl border border-edge/60 bg-stone/40 p-4">
            <f.Icon className="h-5 w-5 text-gold" aria-hidden />
            <p className="mt-2 text-sm font-semibold text-parch">{f.title}</p>
            <p className="mt-1 text-sm leading-relaxed text-dim">{f.text}</p>
          </div>
        ))}
      </section>

      <section id="by-level" className="scroll-mt-32 pb-14 lg:scroll-mt-20">
        <div className="mb-4 flex items-end justify-between gap-4">
          <div>
            <h2 className="section-title">Dungeons by level</h2>
            <p className="mt-1 text-sm text-dim">Level ranges come from the in-game Looking for Group tool. Click a bar to open the guide.</p>
          </div>
        </div>
        <LevelChart dungeons={dungeons} />
      </section>

      <section id="dungeons" className="scroll-mt-32 pb-6 lg:scroll-mt-20">
        <h2 className="section-title mb-4">All dungeons</h2>
        <DungeonBrowser dungeons={dungeons} />
      </section>
    </div>
  );
}
