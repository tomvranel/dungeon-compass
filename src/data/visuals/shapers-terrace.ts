import type { DungeonMaps } from "@/lib/visuals";

// Santiago Reyes's parchment map of the terrace (Atlas de Azeroth: Forever), the current full-size version from his
// own site. (The map in Method's guide is his earlier pre-beta version: same layout, fewer place names.) A new Forever
// dungeon, so there's no Blizzard map and no database positions. The four Archival Panels sit where Method marked
// them on that earlier version; the other pins come from the guide text, matched against Reyes's landmarks. The dirt
// track up from the road is his dotted trail east of the Regrowth Vestibule, and the side passage to the Pillar is
// the bridge on its north side (the road's own bridge onto the island is drawn broken). Treat positions as approximate.
const credit = {
  by: "Santiago Reyes (Atlas de Azeroth: Forever), via sreyesmaps.com",
  url: "https://sreyesmaps.com/mapas/bancal-del-creador-shaper-s-terrace",
};

// Through the shallow west end of the Hidden Wash, between the cave and the plains.
const wash = [{ x: 8.1, y: 17.6 }, { x: 6.9, y: 21.6 }, { x: 7.6, y: 26.6 }];

// The Path of the Shaper, from the Highlands Causeway east along the south edge of the tar pits to the dotted trail.
const road = [
  { x: 16.5, y: 40.9 }, { x: 21, y: 41.3 }, { x: 25, y: 42.4 }, { x: 27.5, y: 45.2 }, { x: 29.6, y: 48.8 },
  { x: 31.6, y: 52.6 }, { x: 34.4, y: 54.2 }, { x: 37.2, y: 55.8 }, { x: 40.6, y: 57.2 }, { x: 44.5, y: 57.4 },
  { x: 47.6, y: 57.7 }, { x: 51, y: 58 }, { x: 55.4, y: 58.6 }, { x: 59.3, y: 58.3 }, { x: 61.6, y: 56.3 },
];

// Reyes's dotted trail, up from the end of the road to the Walk of Communion.
const trail = [
  { x: 62.2, y: 54.8 }, { x: 62.8, y: 52.4 }, { x: 61.9, y: 50.2 }, { x: 61.2, y: 47.2 }, { x: 61.3, y: 43.8 },
  { x: 62.6, y: 41.4 },
];

// From the top of the trail to the Vestibule's gate, over the giant roots Reyes drew around it.
const toGate = [{ x: 61.4, y: 38.2 }, { x: 60.6, y: 34.4 }, { x: 58.8, y: 32.6 }, { x: 55.8, y: 31.2 }];

// East along the Walk of Communion, just below its name.
const walk = [{ x: 66.4, y: 42.8 }, { x: 69.6, y: 42.6 }, { x: 71.6, y: 42.3 }, { x: 73.6, y: 42.6 }];

const maps: DungeonMaps = {
  maps: [{ id: "terrace", label: "Shaper's Terrace", src: "/visuals/shapers-terrace/map-terrace.webp", width: 1400, height: 933, credit }],
  // The portal swirl Reyes drew on the Terrace Overlook balcony, at the edge of the pond.
  portal: { map: "terrace", x: 23.8, y: 69.3 },
  pins: {
    // Into the pond, out by the camp, then west along the dotted trail under the rim, below the spring, to the panel's circle.
    s2: {
      map: "terrace",
      x: 10.2,
      y: 65.8,
      via: [
        { x: 26.4, y: 67.4 }, { x: 23.6, y: 64.4 }, { x: 20.1, y: 66.2 }, { x: 17.7, y: 67 }, { x: 16.2, y: 67.6 },
        { x: 14.3, y: 67.3 }, { x: 13.1, y: 64.6 },
      ],
    },
    // Down the dotted trail on the north side into the crater, round the bushes to the west end of the road.
    s3: {
      map: "terrace",
      x: 7.8,
      y: 42.8,
      via: [
        { x: 8.7, y: 63.6 }, { x: 8.9, y: 61.1 }, { x: 9.7, y: 58.9 }, { x: 10.7, y: 56.4 }, { x: 13.2, y: 53.6 },
        { x: 15.9, y: 50.6 }, { x: 16.3, y: 47.4 }, { x: 15.4, y: 44.3 }, { x: 12, y: 43.2 },
      ],
    },
    // North across the plains to the waterfall at the Hidden Wash; the cave is behind it.
    s4: { map: "terrace", x: 9.9, y: 15.1, via: [{ x: 8.2, y: 38 }, { x: 8.8, y: 32.5 }, ...[...wash].reverse()] },
    // Back to the road, east all the way past the tar pits, then up the dotted trail.
    s5: {
      map: "terrace",
      x: 61.4,
      y: 48.6,
      via: [...wash, { x: 10.4, y: 32.5 }, { x: 13.6, y: 37.4 }, ...road, ...trail.slice(0, 3)],
    },
    s6: { map: "terrace", x: 51.3, y: 30.3, via: [...trail.slice(3), ...toGate] },
    // Back out and east along the Walk of Communion, past the bridge to the Pillar.
    s7: {
      map: "terrace",
      x: 84,
      y: 46.4,
      via: [...[...toGate].reverse(), trail[5], ...walk, { x: 76.8, y: 43.6 }, { x: 80.4, y: 44.9 }],
    },
    // South between the lake and the cliffs, through the narrow strip past the lake's tip, and west along the plateau.
    s8: {
      map: "terrace",
      x: 67.4,
      y: 82.6,
      via: [
        { x: 83.8, y: 51.5 }, { x: 83.6, y: 56.5 }, { x: 83.2, y: 61 }, { x: 83.3, y: 66 }, { x: 84.4, y: 70.4 },
        { x: 84.3, y: 74 }, { x: 83.6, y: 76.2 }, { x: 82, y: 78.2 }, { x: 81.4, y: 80.4 }, { x: 80.9, y: 82.4 },
        { x: 79.6, y: 83.6 }, { x: 77, y: 83.6 }, { x: 73, y: 84.6 }, { x: 69.6, y: 84 },
      ],
    },
    // Between the bush and the lake, then north-west across the road into the tar pits.
    s9: {
      map: "terrace",
      x: 50.3,
      y: 51.6,
      via: [
        { x: 66.1, y: 80.2 }, { x: 65.4, y: 77.6 }, { x: 65.2, y: 74.6 }, { x: 62.4, y: 73.2 }, { x: 59.6, y: 70.8 },
        { x: 58.9, y: 66.3 }, { x: 56.8, y: 62.6 }, { x: 55.5, y: 59.4 }, { x: 53.6, y: 55.8 },
      ],
    },
    s10: { map: "terrace", x: 47.4, y: 62.4, via: [{ x: 49.5, y: 55.4 }, { x: 48.3, y: 58.2 }] },
    // Up through the gap in the low cliffs to the panel at the top of the Botanical Grounds' gate.
    s11: { map: "terrace", x: 42.8, y: 71.4, via: [{ x: 47.3, y: 64.2 }, { x: 46.4, y: 66.6 }, { x: 44.6, y: 69 }] },
    // Back along the road and up the trail, east along the Walk and over the north bridge onto the island.
    s12: {
      map: "terrace",
      x: 73,
      y: 60.4,
      via: [
        { x: 44.6, y: 69 }, { x: 46.4, y: 66.6 }, { x: 47.3, y: 64.2 }, { x: 47.8, y: 61 }, { x: 48.3, y: 58.2 },
        ...road.slice(11), ...trail, ...walk, { x: 74.6, y: 45.3 }, { x: 74, y: 48.5 }, { x: 73.9, y: 51.5 },
        { x: 73.8, y: 54.8 },
      ],
    },
  },
};

export default maps;
