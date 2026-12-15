import type { Metadata } from "next";
import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "About & sources",
  description: "What Dungeon Compass is, where its information comes from, and how to help fix mistakes.",
};

const SOURCES = [
  { name: "Warcraft Tavern: WoW Forever guides", url: "https://www.warcrafttavern.com/forever/guides/dungeons/", what: "Dungeon guides, quest walkthroughs, loot tables and IDs" },
  { name: "Method: WoW Forever dungeon guides", url: "https://www.method.gg/wow-forever/dungeons", what: "Cross-checks for quests, quest XP, trash and bosses" },
  { name: "Wowhead: WoW Forever database", url: "https://www.wowhead.com/forever", what: "Item, quest, NPC and spell tooltips" },
  { name: "Warcraft Wiki", url: "https://warcraft.wiki.gg/wiki/World_of_Warcraft:_Forever", what: "Dungeon list, zones and level ranges" },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6">
      <header className="pb-6 pt-10">
        <h1 className="h-display text-4xl font-bold text-parch">About Dungeon Compass</h1>
      </header>
      <div className="space-y-5 text-lg leading-relaxed text-parch-2">
        <p>
          Dungeon Compass is a free guide for players who are new to World of Warcraft: Forever, or new to its
          dungeons. Every guide answers the same questions in the same order: how do I get there, what do I need,
          which way do I go, what will kill me, and what can drop.
        </p>
        <p>
          It’s meant to sit on a second screen or your phone while you play. <span className="text-parch">Run mode</span>{" "}
          shows one step at a time with big text, and your ticks and progress are saved in your browser.
        </p>
        <p>
          The in-game addon <span className="text-parch">Forever Dungeon Routes</span> draws routes right on your
          dungeon map and was an inspiration for this site. They work well together: the addon for where to walk, this
          site for what to expect.
        </p>
      </div>

      <h2 className="section-title mt-12">Sources</h2>
      <p className="mt-2 text-parch-2">
        WoW: Forever launched on 4 November 2026 and is still being hotfixed. The guides are compiled from these
        community sources and written in plain words for new players. Each dungeon page lists the exact pages it was
        built from and the date it was checked.
      </p>
      <ul className="mt-5 space-y-3">
        {SOURCES.map((s) => (
          <li key={s.url} className="card p-4">
            <a href={s.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 font-semibold text-gold hover:underline">
              {s.name} <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <p className="mt-1 text-sm text-dim">{s.what}</p>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-sm text-dim">
        Shortcuts and tips marked <span className="rounded border border-edge-2 px-1 text-xs">Classic tip</span> come
        from the original 2004 version of a dungeon. They usually still work, but haven’t been confirmed in Forever yet.
        The guides for Zul’Farrak and the dungeons after it are built from Classic-era guides, because those dungeons
        weren’t open in the Forever beta. Each of those guides says so at the top.
      </p>

      <h2 className="section-title mt-12">Spotted a mistake?</h2>
      <p className="mt-2 text-parch-2">
        Hotfixes change things, and some details are hard to confirm. If something is wrong, missing or out of date,
        please{" "}
        <a href={`${SITE.repo}/issues/new`} className="link" target="_blank" rel="noreferrer">
          open an issue on GitHub
        </a>
        . The site is open source, so you can also edit the dungeon data directly in a pull request.
      </p>

      <h2 className="section-title mt-12">Fine print</h2>
      <p className="mt-2 text-sm leading-relaxed text-dim">
        Dungeon Compass is an unofficial fan project. It is not affiliated with, endorsed, sponsored or approved by
        Blizzard Entertainment. World of Warcraft, Warcraft and WoW: Forever are trademarks or registered trademarks of
        Blizzard Entertainment, Inc. Item tooltips are provided by Wowhead. No cookies, no tracking: your preferences
        stay in your browser.
      </p>
      <p className="mt-8">
        <Link href="/" className="btn-ghost">
          ← Back to all dungeons
        </Link>
      </p>
    </div>
  );
}
