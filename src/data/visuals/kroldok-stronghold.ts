import type { DungeonMaps } from "@/lib/visuals";

// Santiago Reyes's parchment map of the stronghold (Atlas de Azeroth: Forever), the full-size original from his
// own site. A new Forever dungeon, so there's no Blizzard map and no database positions. Pins were placed from
// the guide text and from the minimaps in Warcraft Tavern's boss screenshots, matched against the towers,
// bridges and roads Reyes drew. Lines follow his roads. Treat positions as approximate (within a few percent).
const credit = {
  by: "Santiago Reyes (Atlas de Azeroth: Forever), via sreyesmaps.com",
  url: "https://sreyesmaps.com/mapas/la-fortaleza-krol-dok",
};

// Across the stone terrace past Toof, then north through the courtyard below Mugg's house.
const terrace = [{ x: 63.6, y: 40.6 }, { x: 65.5, y: 38 }, { x: 65.8, y: 34 }, { x: 66.4, y: 30.5 }];

const maps: DungeonMaps = {
  maps: [{ id: "stronghold", label: "Krol'dok Stronghold", src: "/visuals/kroldok-stronghold/map-stronghold.webp", width: 1400, height: 933, credit }],
  // The portal swirl Reyes drew by the cave, west of the big gates.
  portal: { map: "stronghold", x: 20.3, y: 80.8 },
  pins: {
    s2: { map: "stronghold", x: 21.4, y: 73, via: [{ x: 20.5, y: 77.5 }, { x: 20.9, y: 74.5 }] },
    // Right off the road and down into the quarry basin.
    s3: {
      map: "stronghold",
      x: 28.4,
      y: 71.3,
      via: [{ x: 21.9, y: 72 }, { x: 23.9, y: 70 }, { x: 24.9, y: 69 }, { x: 26.5, y: 68.9 }, { x: 28.1, y: 69.1 }],
    },
    // Back to the road, up over the top and down into the compound north of the big gates.
    s4: {
      map: "stronghold",
      x: 39.1,
      y: 68.6,
      via: [
        { x: 28.1, y: 69.1 }, { x: 26.5, y: 68.9 }, { x: 25.2, y: 68.6 }, { x: 26, y: 66 }, { x: 26.8, y: 64 },
        { x: 27.6, y: 62.2 }, { x: 30, y: 61.3 }, { x: 32, y: 60.1 }, { x: 34, y: 61 }, { x: 36, y: 63.2 }, { x: 38, y: 65.4 },
      ],
    },
    s5: { map: "stronghold", x: 40.6, y: 74, via: [{ x: 40, y: 70.5 }, { x: 39.4, y: 72.5 }] },
    // Through Zarmok's gate in the east wall, then north-east along the road.
    s6: {
      map: "stronghold",
      x: 55.6,
      y: 65,
      via: [
        { x: 41.9, y: 75 }, { x: 43, y: 75 }, { x: 44.6, y: 75.6 }, { x: 46.5, y: 76 }, { x: 48.5, y: 76.2 },
        { x: 50.3, y: 75.5 }, { x: 51.5, y: 74 }, { x: 52, y: 73 }, { x: 53.5, y: 70 }, { x: 54.8, y: 68 }, { x: 55.3, y: 66 },
      ],
    },
    // Tunk's forge, where the road bends left.
    s7: { map: "stronghold", x: 57.2, y: 60.2, via: [{ x: 55.9, y: 64 }, { x: 56.8, y: 62 }] },
    // North-west under the lower bridge, left at the fork, uphill to the second fork (Zalfan's side path).
    s8: {
      map: "stronghold",
      x: 43.2,
      y: 49,
      via: [
        { x: 56.5, y: 59 }, { x: 55.1, y: 57 }, { x: 54.6, y: 56 }, { x: 53.8, y: 54.4 }, { x: 52.9, y: 52 },
        { x: 51.9, y: 51 }, { x: 50.2, y: 51.1 }, { x: 48.5, y: 51.2 }, { x: 47, y: 51.2 }, { x: 45.6, y: 50.8 }, { x: 44, y: 49.9 },
      ],
    },
    // Left again, up onto the stone terrace with Nar'gurk's circle.
    s9: {
      map: "stronghold",
      x: 37.8,
      y: 56.3,
      via: [{ x: 42, y: 49.4 }, { x: 40.4, y: 50.1 }, { x: 39.4, y: 51 }, { x: 39.8, y: 52.6 }, { x: 39.6, y: 54.6 }],
    },
    // Back down to the road, which curves around the buildings to the foot of the first bridge.
    s10: {
      map: "stronghold",
      x: 50.9,
      y: 56.6,
      via: [{ x: 39.6, y: 54.6 }, { x: 41, y: 54.4 }, { x: 43, y: 55.4 }, { x: 45, y: 55.5 }, { x: 47, y: 55.6 }, { x: 48, y: 57 }, { x: 49.2, y: 57.8 }],
    },
    // Across both bridges; Toof waits where the second one ends.
    s11: {
      map: "stronghold",
      x: 61.8,
      y: 42.3,
      via: [{ x: 52.8, y: 54.9 }, { x: 54.8, y: 52.6 }, { x: 56.8, y: 50.7 }, { x: 57.8, y: 48.6 }, { x: 59.8, y: 45.6 }],
    },
    // Rare spawn: the house west of Mugg's.
    s12: {
      map: "stronghold",
      x: 63.8,
      y: 18.5,
      via: [...terrace, { x: 64.7, y: 28.4 }, { x: 62.8, y: 26.4 }, { x: 62.8, y: 22 }],
    },
    s13: { map: "stronghold", x: 68.4, y: 16.4, via: [...terrace, { x: 67.1, y: 26 }, { x: 67.9, y: 21.5 }] },
  },
  pois: [{ map: "stronghold", x: 44.6, y: 75.6, label: "Gate" }],
  labels: [
    { map: "stronghold", x: 27, y: 77.5, text: "Ogre quarry" },
    { map: "stronghold", x: 34.5, y: 51.5, text: "Summit" },
    { map: "stronghold", x: 61, y: 52.5, text: "Bridges" },
  ],
};

export default maps;
