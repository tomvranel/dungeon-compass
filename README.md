# Dungeon Compass

**Know the dungeon before you pull.** Interactive, beginner-friendly guides to every dungeon in
**World of Warcraft: Forever**: how to get there, what to bring, the route room by room, quest
objectives pinned to the spot you finish them, shortcuts, boss and trash mechanics, and the loot.

**Live:** https://dungeon-compass.vercel.app

## What's in a guide

- **Getting there.** Faction-specific travel steps, the nearest flight paths, entrance coordinates and
  a copyable `/way` command.
- **Before you go.** Keys, attunements and required items.
- **The route.** Every room in order, with progress you can tick off, quest objectives on the step
  where you complete them, and shortcuts (jumps, swims, skips) marked.
- **Run mode.** One step at a time, big text, keyboard arrows and a "keep screen on" toggle for a second
  screen or a phone.
- **Bosses.** Abilities sorted by danger, each with what to do about it, plus tips for each role.
- **Loot.** Every drop with Wowhead tooltips, filterable by your class and by source.
- **Quests.** Where to pick them up, objectives, turn-in and rewards, filtered by faction.
- Site-wide: a level picker ("what should I run at level 27?"), search (`Ctrl K` or `/`), a
  new-player primer and a tracker for the Legacy Spelunker challenges.

Preferences and progress (faction, level, class, route ticks) are stored in the browser only.

## Development

Requires Node 24.

```bash
npm install
npm run dev          # http://localhost:3000
npm run check        # regenerate the index, validate data, typecheck and lint
npm run build
```

### Data

Each dungeon is one typed file in `src/data/dungeons/<slug>.ts` (see `src/lib/types.ts`;
`hall-of-thanes.ts` is the reference example).

- `npm run gen-index` regenerates `src/data/dungeons/index.ts` (also runs before every build).
- `npm run validate` checks every file for broken references (boss ids, steps, quests, items).
- `npm run fetch-items` pulls item name, quality, icon and level for every referenced item ID from
  Wowhead's WoW: Forever database into `src/data/items.json` and reports IDs whose names don't match.

Guides are written from community sources (listed on each page and on the About page) and checked
against each other. Notes marked **Classic tip** come from the original game and haven't been confirmed
in Forever yet. Found a mistake? [Open an issue](https://github.com/tomvranel/dungeon-compass/issues).

## Stack

Next.js 16 (App Router, Cache Components, fully static), React 19, Tailwind CSS 4, TypeScript.
Hosted on Vercel.

## Disclaimer

A free fan project. Not affiliated with or endorsed by Blizzard Entertainment. World of Warcraft and
WoW: Forever are trademarks of Blizzard Entertainment, Inc. Item tooltips and icons are provided by
Wowhead.
