import type { DungeonMaps } from "@/lib/visuals";

// Blizzard's in-game maps of Blackfathom Deeps (the Cataclysm Classic copies, served by Wowhead), labelled with the game's
// floor names. Boss, NPC, object and trash positions are recorded spawn points from a Wrath-era database, and they sit on
// these maps' skulls and corridors. The Fathom Stone (with Baron Aquanis) is filed under the Forgotten Pool floor, in a
// part that map doesn't draw; the game's own map bounds (UiMapAssignment) put it on the sunken square in the Moonshrine
// Ruins, and show the Forgotten Pool lies just east of the ruins, under the sanctum, so the swim into it starts at the
// ruins' east edge. Route lines were traced along the tunnels and lakes with naga, crab, murloc, satyr and cultist spawn
// points. Kelris and the four braziers share one spot: the database puts the braziers right around him.
const credit = { by: "Blizzard Entertainment, via Wowhead", url: "https://www.wowhead.com/cata/zone=719" };

const maps: DungeonMaps = {
  maps: [
    { id: "pool-of-askar", label: "The Pool of Ask'ar", src: "/visuals/blackfathom-deeps/map-pool-of-askar.webp", width: 1024, height: 683, credit },
    { id: "moonshrine-sanctum", label: "Moonshrine Sanctum", src: "/visuals/blackfathom-deeps/map-moonshrine-sanctum.webp", width: 1024, height: 683, credit },
    { id: "forgotten-pool", label: "The Forgotten Pool", src: "/visuals/blackfathom-deeps/map-forgotten-pool.webp", width: 1024, height: 683, credit },
  ],
  portal: { map: "pool-of-askar", x: 45.5, y: 11 },
  pins: {
    // Down the entrance tunnel, round the Drowned Sacellum and down its west side, where the crabs wait.
    s2: {
      map: "pool-of-askar",
      x: 42,
      y: 42.5,
      via: [
        { x: 48, y: 12.3 }, { x: 50.3, y: 15.5 }, { x: 51.6, y: 20 }, { x: 52.9, y: 25 }, { x: 53.4, y: 29.5 }, { x: 51.3, y: 33.2 },
        { x: 48.3, y: 34.6 }, { x: 45.3, y: 35.6 }, { x: 43, y: 38.3 },
      ],
    },
    // Into the lake: Ghamoo-ra's sandbank in the middle.
    s3: { map: "pool-of-askar", x: 32.9, y: 60.2, via: [{ x: 41.3, y: 46.5 }, { x: 39.8, y: 50.5 }, { x: 36.8, y: 54 }] },
    // West through the lake and the flooded passage to Sarevess' cave.
    s4: {
      map: "pool-of-askar",
      x: 10.1,
      y: 36,
      via: [{ x: 29, y: 55.5 }, { x: 25.5, y: 50.5 }, { x: 22.8, y: 46.5 }, { x: 19.5, y: 43 }, { x: 15.5, y: 42.2 }, { x: 12.8, y: 40.5 }],
    },
    // Optional: from Sarevess back through the lake and along the satyr tunnel (the same way as the link down), then
    // north from the crossing, before the tunnel goes down, up the channel to the murloc cave.
    s5: {
      map: "pool-of-askar",
      x: 52.3,
      y: 55.1,
      via: [
        { x: 12.8, y: 40.5 }, { x: 15.5, y: 42.2 }, { x: 19.5, y: 43 }, { x: 22.8, y: 46.5 }, { x: 24.3, y: 52 }, { x: 24.5, y: 59 },
        { x: 25, y: 65.5 }, { x: 28, y: 68.5 }, { x: 30.5, y: 72 }, { x: 31.2, y: 77 }, { x: 30.8, y: 82 }, { x: 29.8, y: 86.5 },
        { x: 31, y: 89.5 }, { x: 35.5, y: 90 }, { x: 37.5, y: 92.2 }, { x: 40, y: 93.2 }, { x: 44.5, y: 92.5 }, { x: 48, y: 91.5 },
        { x: 51.5, y: 88.5 }, { x: 54.5, y: 86.5 }, { x: 56.2, y: 82 }, { x: 56.6, y: 77 }, { x: 57.5, y: 73.2 }, { x: 57.3, y: 72.2 },
        { x: 56.3, y: 68.5 }, { x: 55.8, y: 64.5 }, { x: 54.5, y: 60.5 },
      ],
    },
    // Down the satyr tunnel below the lakes to Lorgus Jett.
    s6: { map: "moonshrine-sanctum", x: 35.4, y: 48.3, via: [{ x: 38.8, y: 34 }, { x: 39.3, y: 40 }, { x: 38.3, y: 45 }] },
    // On down the tunnel into the ruins, along the terrace and down the steps to the sunken square with the Fathom Stone.
    s7: {
      map: "moonshrine-sanctum",
      x: 41.4,
      y: 75.4,
      via: [
        { x: 35, y: 52 }, { x: 34.5, y: 55 }, { x: 31.5, y: 59 }, { x: 30, y: 62.5 }, { x: 31.5, y: 65.5 }, { x: 34.5, y: 65.6 },
        { x: 38, y: 65.6 }, { x: 40.6, y: 68.5 }, { x: 40.6, y: 71.5 },
      ],
    },
    // Optional: Old Serra'kis circles the island; this is the recorded spot nearest the way in.
    s8: { map: "forgotten-pool", x: 60.9, y: 54.8, via: [{ x: 44, y: 64 }, { x: 50, y: 61.5 }, { x: 56, y: 58.5 }] },
    // Across the ruins' lower end and in through the sanctum's west door.
    s9: { map: "moonshrine-sanctum", x: 51.9, y: 81.6, via: [{ x: 42.8, y: 79 }, { x: 46, y: 81.2 }, { x: 48, y: 81.5 }] },
    s10: { map: "moonshrine-sanctum", x: 51.9, y: 81.6 },
    // Out through the east door, along the passage and into the lair.
    s11: {
      map: "moonshrine-sanctum",
      x: 85.6,
      y: 86.6,
      via: [{ x: 57, y: 81.5 }, { x: 60.5, y: 83 }, { x: 64, y: 85.8 }, { x: 68, y: 86.3 }, { x: 72, y: 86 }, { x: 78, y: 86.5 }],
    },
  },
  links: [
    {
      map: "pool-of-askar",
      x: 60.5,
      y: 72.5,
      to: "moonshrine-sanctum",
      label: "On to Moonshrine Sanctum",
      // From Sarevess back through the lake, down its south end and along the satyr tunnel to the crossing.
      via: [
        { x: 12.8, y: 40.5 }, { x: 15.5, y: 42.2 }, { x: 19.5, y: 43 }, { x: 22.8, y: 46.5 }, { x: 24.3, y: 52 }, { x: 24.5, y: 59 },
        { x: 25, y: 65.5 }, { x: 28, y: 68.5 }, { x: 30.5, y: 72 }, { x: 31.2, y: 77 }, { x: 30.8, y: 82 }, { x: 29.8, y: 86.5 },
        { x: 31, y: 89.5 }, { x: 35.5, y: 90 }, { x: 37.5, y: 92.2 }, { x: 40, y: 93.2 }, { x: 44.5, y: 92.5 }, { x: 48, y: 91.5 },
        { x: 51.5, y: 88.5 }, { x: 54.5, y: 86.5 }, { x: 56.2, y: 82 }, { x: 56.6, y: 77 }, { x: 57.5, y: 73.2 },
      ],
    },
    {
      map: "moonshrine-sanctum",
      x: 37.9,
      y: 30.1,
      to: "pool-of-askar",
      label: "Back to The Pool of Ask'ar",
      via: [{ x: 36.8, y: 45.5 }, { x: 38.4, y: 40.5 }, { x: 38, y: 34.5 }],
    },
    { map: "moonshrine-sanctum", x: 46.3, y: 76.3, to: "forgotten-pool", label: "On to The Forgotten Pool", via: [{ x: 43.5, y: 76.5 }] },
    { map: "forgotten-pool", x: 40.5, y: 67.5, to: "moonshrine-sanctum", label: "Back to Moonshrine Sanctum" },
  ],
  pois: [{ map: "pool-of-askar", x: 20.8, y: 75.3, label: "Thaelrid" }],
};

export default maps;
