import type { Metadata } from "next";
import Link from "next/link";
import { RaidMarker, type MarkerName } from "@/components/RaidMarker";
import {
  Shield,
  HeartPulse,
  Crosshair,
  Users,
  Megaphone,
  RotateCcw,
  Footprints,
  Coins,
  ScrollText,
  Trophy,
  Skull,
  Hourglass,
  Wand2,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Dungeon basics for new players",
  description:
    "Everything a new WoW: Forever player needs before their first dungeon: roles, pulling, target markers, crowd control, loot rules, the Looking for Group tool, resets and a glossary.",
};

const ROLES = [
  {
    Icon: Shield,
    cls: "text-alliance",
    name: "Tank",
    who: "Warrior, Paladin (Protection), Druid (bear)",
    text: "Starts every fight and keeps the enemies hitting them, not the rest of the group. Leads the pace and decides which pack is next.",
  },
  {
    Icon: HeartPulse,
    cls: "text-fel",
    name: "Healer",
    who: "Priest, Druid, Shaman, Paladin",
    text: "Keeps everyone alive and watches their mana. When a healer is out of mana (\"OOM\"), the group waits while they drink.",
  },
  {
    Icon: Crosshair,
    cls: "text-blood",
    name: "Damage (DPS)",
    who: "Everyone else: Rogue, Mage, Warlock, Hunter and damage specs",
    text: "Kills things in the right order, without stealing the tank's aggro. Many DPS classes also crowd-control one enemy per pull.",
  },
];

const MARKERS: { name: MarkerName; means: string; who: string }[] = [
  { name: "Skull", means: "Kill this first", who: "Everyone" },
  { name: "Cross", means: "Kill this second", who: "Everyone" },
  { name: "Moon", means: "Polymorph (sheep) it", who: "Mage" },
  { name: "Circle", means: "Sap it before the pull", who: "Rogue" },
  { name: "Square", means: "Freezing Trap it", who: "Hunter" },
  { name: "Diamond", means: "Banish, Seduce or Fear it", who: "Warlock" },
  { name: "Star", means: "Shackle it (undead only)", who: "Priest" },
  { name: "Triangle", means: "Hibernate or Root it", who: "Druid" },
];

const CC = [
  { cls: "Mage", spell: "Polymorph", on: "Humanoids, beasts", note: "Breaks on any damage. The best CC in the game, so keep AoE away from the sheep." },
  { cls: "Rogue", spell: "Sap", on: "Humanoids, out of combat", note: "Apply before the pull. Lasts long and doesn't pull the rest of the pack." },
  { cls: "Warlock", spell: "Banish / Fear / Seduce", on: "Demons & elementals / most things / humanoids (Succubus)", note: "Fear makes enemies run, sometimes into new packs. Use it carefully." },
  { cls: "Hunter", spell: "Freezing Trap", on: "Almost anything", note: "Lay it, then pull the target onto it. Needs the hunter to be out of combat to place it." },
  { cls: "Priest", spell: "Shackle Undead", on: "Undead", note: "Great in Shadowfang Keep, Razorfen Downs, Scholomance, Stratholme." },
  { cls: "Druid", spell: "Hibernate / Entangling Roots", on: "Beasts & dragonkin / most things", note: "Roots keep melee enemies in place but they can still cast." },
  { cls: "Paladin", spell: "Turn Undead", on: "Undead", note: "Makes undead flee. Handy in an emergency." },
];

const GLOSSARY: [string, string][] = [
  ["Add", "An extra enemy that joins a fight, often summoned by a boss."],
  ["Aggro / threat", "Who an enemy wants to attack. The tank wants all of it, and you don't."],
  ["AoE", "Area of effect: hits everything in an area. Great on packs, terrible near a sheep."],
  ["CC", "Crowd control: taking an enemy out of the fight for a while (sheep, sap, trap, shackle…)."],
  ["Elite", "A tougher enemy with a gold dragon on its portrait. Dungeons are full of them."],
  ["Kite", "Keep an enemy chasing you while you damage it, without letting it hit you."],
  ["LoS", "Line of sight. A “LoS pull” means hiding behind a corner so enemy casters have to walk to you."],
  ["OOM", "Out of mana. When the healer says it, stop and let them drink."],
  ["Patrol / pat", "An enemy that walks a route. Wait for it to come to you, or it joins a fight halfway through."],
  ["Pull", "Starting a fight with a pack, done by the tank. Also used for the pack itself (“next pull”)."],
  ["Runner", "An enemy that flees at low health and brings friends. Stun, slow or kill it fast."],
  ["Social aggro", "Enemies standing close together join each other's fight."],
  ["Tank & spank", "A boss with no mechanics worth mentioning: tank it and hit it."],
  ["Trash", "All the non-boss enemies."],
  ["Wipe", "The whole group dies. Everyone releases and runs back together."],
  ["Interrupt / kick", "Stopping an enemy's spell cast, e.g. a heal or a big fireball."],
  ["Dispel / cleanse", "Removing a curse, poison, disease or magic effect from a player."],
  ["Respawn", "Enemies coming back after a while. Don't dawdle in long dungeons."],
];

function H2({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="section-title scroll-mt-28 pt-12">
      {children}
    </h2>
  );
}

export default function BasicsPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6">
      <header className="pt-10">
        <p className="kicker text-gold/80">Start here</p>
        <h1 className="h-display mt-2 text-4xl font-bold text-parch sm:text-5xl">Dungeon basics</h1>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed text-parch-2">
          Never done a dungeon, or never done one in WoW: Forever? This page covers what everyone else in your group
          will assume you know. It takes about five minutes to read.
        </p>
      </header>

      <section className="card mt-8 p-5 sm:p-6">
        <p className="kicker mb-3">Your first run, in short</p>
        <ol className="grid gap-3 sm:grid-cols-2">
          {[
            "Find a group of five with the Looking for Group tool: a tank, a healer and three damage dealers.",
            "Pick up the dungeon's quests first. In Forever, most of a dungeon's XP comes from its quests.",
            "Travel to the entrance. Nothing teleports you there, so plan the trip.",
            "Inside, let the tank pull. Kill the skull first, leave marked crowd-controlled enemies alone.",
            "Don't stand in fire, puddles or anything glowing. Move out first, then keep attacking.",
            "Roll Need only on gear your character will actually wear. Greed on everything else.",
          ].map((t, i) => (
            <li key={i} className="flex gap-3 text-parch-2">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold/15 text-xs font-bold text-gold">{i + 1}</span>
              <span className="leading-relaxed">{t}</span>
            </li>
          ))}
        </ol>
      </section>

      <H2 id="roles">The three roles</H2>
      <div className="mt-5 grid gap-4 md:grid-cols-3">
        {ROLES.map((r) => (
          <div key={r.name} className="card p-5">
            <r.Icon className={`h-6 w-6 ${r.cls}`} />
            <h3 className="mt-2 text-lg font-semibold text-parch">{r.name}</h3>
            <p className="text-xs text-dim">{r.who}</p>
            <p className="mt-2 text-sm leading-relaxed text-parch-2">{r.text}</p>
          </div>
        ))}
      </div>

      <H2 id="pulling">Pulling without dying</H2>
      <div className="mt-5 grid gap-4 md:grid-cols-2">
        {[
          ["Let the tank go first", "Wait two or three seconds after the tank engages before you start hitting. If an enemy turns toward you, stop attacking and let the tank take it back."],
          ["Packs come as a group", "Enemies standing together all join the fight (social aggro). Pull one pack at a time and clear a space before fighting a boss."],
          ["Watch the patrols", "Some enemies walk a route. Kill them when they come to you, or wait until they're out of the way, so you don't fight two packs at once."],
          ["Casters won't come to you", "Enemy casters stay at range. Have the tank pull around a corner (a line-of-sight pull) so the whole pack runs into melee range."],
          ["Stop the runners", "Low-health humanoids often run away to fetch help. Stun, slow or burst them down before they reach the next pack."],
          ["Mind the crowd control", "Don't cast area spells or attack a polymorphed or sapped enemy. Breaking CC early is the classic way to wipe."],
        ].map(([t, x]) => (
          <div key={t} className="card p-5">
            <h3 className="font-semibold text-parch">{t}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-parch-2">{x}</p>
          </div>
        ))}
      </div>

      <H2 id="markers">Raid markers</H2>
      <p className="mt-2 text-sm text-dim">The usual meaning of each marker. Groups can agree on something else, so ask if you’re unsure.</p>
      <div className="card mt-5 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="border-b border-edge bg-stone-2/60 text-left text-xs uppercase tracking-wider text-dim">
            <tr>
              <th className="px-4 py-2.5">Marker</th>
              <th className="px-4 py-2.5">Means</th>
              <th className="px-4 py-2.5">Usually for</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-edge/60">
            {MARKERS.map((m) => (
              <tr key={m.name}>
                <td className="px-4 py-2.5 font-semibold text-parch">
                  <span className="flex items-center gap-2.5">
                    <RaidMarker name={m.name} />
                    {m.name}
                  </span>
                </td>
                <td className="px-4 py-2.5 text-parch-2">{m.means}</td>
                <td className="px-4 py-2.5 text-parch-2">{m.who}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <H2 id="cc">Crowd control by class</H2>
      <div className="mt-5 grid gap-3 md:grid-cols-2">
        {CC.map((c) => (
          <div key={c.cls} className="card p-4">
            <p className="flex flex-wrap items-baseline gap-2">
              <span className="font-semibold text-parch">{c.cls}</span>
              <span className="text-gold-2">{c.spell}</span>
            </p>
            <p className="mt-0.5 text-xs text-dim">Works on: {c.on}</p>
            <p className="mt-2 text-sm leading-relaxed text-parch-2">{c.note}</p>
          </div>
        ))}
      </div>

      <H2 id="forever">How dungeons work in WoW: Forever</H2>
      <p className="mt-2 max-w-3xl text-sm text-dim">Forever is based on Classic, but a few dungeon rules are different from both Classic and modern WoW.</p>
      <div className="mt-5 grid gap-4 md:grid-cols-2">
        {[
          {
            Icon: Users,
            t: "Looking for Group is a notice board",
            x: "The in-game LFG tool lists players and groups, but it doesn't match you automatically or teleport you. Post a listing (pick a playstyle: Learning, Relaxed, Competitive or Carry Offered), browse others, and message people before inviting. Tanks and healers are always in short supply. Pick one of those roles and you'll find groups fast.",
          },
          {
            Icon: Footprints,
            t: "You have to travel there",
            x: "Meeting Stones can't summon players in Forever. The one exception is a Warlock's Ritual of Summoning, which needs the Warlock plus two other party members already at the dungeon. Everyone else walks, flies or rides there, so the “Getting there” section of each guide is worth reading.",
          },
          {
            Icon: RotateCcw,
            t: "Resets and the hourly cap",
            x: "To reset a dungeon, everyone leaves, then the leader right-clicks their portrait and resets all instances. All enemies come back. You can enter only a limited number of fresh dungeon instances per hour. It's currently 5, after a November hotfix halved it. Hit the cap and you're locked out until the hour passes.",
          },
          {
            Icon: ScrollText,
            t: "Quests are where the XP is",
            x: "Most of a dungeon's experience comes from its one-time quests, not from kills. Grab every quest before you go in: each guide lists them and pins every objective to the step where you finish it. Repeat runs are for loot, not for levelling.",
          },
          {
            Icon: Coins,
            t: "Loot works a little differently",
            x: "Hundreds of new items were added to old and new dungeons, many with stats tuned for a class, a zone or a kind of enemy. Every item that drops unlocks its appearance in the transmog collection for everyone who could use it, even if someone else wins the roll. Dungeons also drop Tarnished Undermine Real, a currency you can spend on extra rewards.",
          },
          {
            Icon: Trophy,
            t: "Legacy: the Spelunker challenges",
            x: "Forever's Legacy system replaces achievements. Kill the named boss in every dungeon of a group to complete Novice, Experienced or Master Spelunker. Each one is worth 1 Legacy Point.",
            link: { href: "/legacy", label: "Open the Spelunker tracker →" },
          },
          {
            Icon: Skull,
            t: "One difficulty",
            x: "There are no Heroic or Mythic versions. A dungeon's difficulty depends only on its level and your group's level and gear, so being 2–3 levels above the minimum makes a big difference.",
          },
          {
            Icon: Hourglass,
            t: "Respect the clock",
            x: "Big dungeons like Blackrock Depths, Maraudon or Sunken Temple can take two hours or more. Agree up front on how far you're going (just the quests? full clear?) so nobody has to leave halfway through.",
          },
        ].map((c) => (
          <div key={c.t} className="card p-5">
            <c.Icon className="h-5 w-5 text-gold" />
            <h3 className="mt-2 font-semibold text-parch">{c.t}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-parch-2">{c.x}</p>
            {c.link && (
              <Link href={c.link.href} className="mt-2 inline-block text-sm font-semibold text-gold hover:underline">
                {c.link.label}
              </Link>
            )}
          </div>
        ))}
      </div>

      <H2 id="loot">Loot etiquette</H2>
      <div className="card mt-5 space-y-3 p-5 text-sm leading-relaxed text-parch-2">
        <p>
          <span className="font-semibold text-parch">Need</span> if the item is an upgrade you’ll wear or use right now
          in your main role. <span className="font-semibold text-parch">Greed</span> if you’d just sell it or disenchant
          it. <span className="font-semibold text-parch">Pass</span> if you don’t want it at all.
        </p>
        <p>
          <span className="font-semibold text-parch">Bind on Pickup</span> items can’t be traded after you loot them,
          so needing on something you can’t use takes it away from someone who could. Bind on Equip items can be sold
          or traded, so most groups greed on those unless someone will wear it right away.
        </p>
        <p>
          The loot table on each guide has a class filter. Pick your class to see what’s worth rolling on before the boss
          even dies.
        </p>
      </div>

      <H2 id="death">When things go wrong</H2>
      <div className="mt-5 grid gap-4 md:grid-cols-3">
        {[
          { Icon: Wand2, t: "Resurrection", x: "Priests, Paladins and Shamans can resurrect dead players out of combat. Druids can bring someone back mid-fight with Rebirth. Shamans can even revive themselves with Reincarnation." },
          { Icon: Megaphone, t: "Say what's happening", x: "Call it out in party chat: “oom”, “need a minute”, “afk 2 min”. The tank can't see that you're out of mana or that your dog is at the door." },
          { Icon: RotateCcw, t: "Wipes happen", x: "If everyone dies, release together and run back from the graveyard. Wait until the whole group is back and buffed before the next pull." },
        ].map((c) => (
          <div key={c.t} className="card p-5">
            <c.Icon className="h-5 w-5 text-gold" />
            <h3 className="mt-2 font-semibold text-parch">{c.t}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-parch-2">{c.x}</p>
          </div>
        ))}
      </div>

      <H2 id="glossary">Glossary</H2>
      <dl className="card mt-5 grid gap-x-8 gap-y-4 p-5 sm:grid-cols-2">
        {GLOSSARY.map(([term, def]) => (
          <div key={term}>
            <dt className="font-semibold text-gold-2">{term}</dt>
            <dd className="mt-0.5 text-sm leading-relaxed text-parch-2">{def}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-gold/30 bg-gold/[0.06] p-6">
        <p className="text-parch">
          Ready? Pick a dungeon for your level and read its route before you zone in.
        </p>
        <Link href="/#dungeons" className="btn-primary">
          Find a dungeon
        </Link>
      </div>
    </div>
  );
}
