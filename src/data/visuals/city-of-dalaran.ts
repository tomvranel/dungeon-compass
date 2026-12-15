import type { DungeonMaps } from "@/lib/visuals";

// Santiago Reyes's "Atlas de Azeroth: Forever" maps (sreyesmaps.com), uncropped. The sewers map follows Blizzard's
// WotLK Underbelly map closely; the city map is drawn turned about 30 degrees clockwise from the game's north.
// No recorded positions exist, so pins were placed from the guide text, Warcraft Tavern's overhead map (boss
// portraits and its "Sewer Exit" label) and screenshots, carried over through Blizzard's WotLK Dalaran maps,
// whose layout both drawings follow.
const credit = {
  by: "Santiago Reyes (Atlas de Azeroth: Forever), via sreyesmaps.com",
  url: "https://sreyesmaps.com/mapas/la-ciudad-de-dalaran",
};

const maps: DungeonMaps = {
  maps: [
    { id: "sewers", label: "Dalaran Sewers", src: "/visuals/city-of-dalaran/map-sewers.webp", width: 1400, height: 933, credit },
    { id: "city", label: "City of Dalaran", src: "/visuals/city-of-dalaran/map-city.webp", width: 1400, height: 933, credit },
  ],
  portal: { map: "sewers", x: 18.7, y: 83.6 },
  pins: {
    s2: {
      map: "sewers",
      x: 36,
      y: 52.5,
      via: [{ x: 22, y: 79.8 }, { x: 25.3, y: 75.2 }, { x: 28.3, y: 70.2 }, { x: 30.9, y: 65.2 }, { x: 33.1, y: 60.2 }, { x: 34.6, y: 56.4 }],
    },
    s3: {
      map: "sewers",
      x: 54.2,
      y: 51.1,
      via: [{ x: 38.8, y: 49.2 }, { x: 41.5, y: 45.5 }, { x: 45, y: 46.5 }, { x: 49.5, y: 48.5 }],
    },
    s4: {
      map: "sewers",
      x: 66.5,
      y: 65.8,
      via: [{ x: 57.4, y: 53.2 }, { x: 60.4, y: 54.4 }, { x: 63.6, y: 56.6 }, { x: 64.6, y: 60 }, { x: 65.2, y: 63 }],
    },
    s5: { map: "sewers", x: 67.2, y: 57.3, via: [{ x: 57.4, y: 53.2 }, { x: 60.4, y: 54.4 }, { x: 63.6, y: 55.4 }] },
    s6: {
      map: "city",
      x: 36.1,
      y: 82.6,
      via: [
        { x: 47.5, y: 70.4 }, { x: 44.6, y: 68.9 }, { x: 43.1, y: 70.5 }, { x: 41.5, y: 72.7 },
        { x: 39.8, y: 75.3 }, { x: 38.7, y: 77.6 },
      ],
    },
    s7: {
      map: "city",
      x: 52.4,
      y: 83.9,
      via: [
        { x: 38.7, y: 77.6 }, { x: 39.8, y: 75.3 }, { x: 41.5, y: 72.7 }, { x: 43.1, y: 70.5 }, { x: 44.6, y: 68.9 },
        { x: 47.5, y: 70.4 }, { x: 50.3, y: 72.2 }, { x: 51, y: 76.3 }, { x: 52.2, y: 79.4 },
      ],
    },
    s8: {
      map: "city",
      x: 51.6,
      y: 54.3,
      via: [
        { x: 52.2, y: 79.4 }, { x: 51, y: 76.3 }, { x: 50.3, y: 72.2 }, { x: 51.2, y: 68.4 }, { x: 52.6, y: 65.6 },
        { x: 55.3, y: 61.6 }, { x: 56.3, y: 58.6 }, { x: 54.6, y: 57.4 },
      ],
    },
    s9: {
      map: "city",
      x: 66.9,
      y: 51.2,
      via: [{ x: 54.6, y: 57.4 }, { x: 58, y: 57.2 }, { x: 61.6, y: 57 }, { x: 63.2, y: 55.4 }, { x: 65.2, y: 54.2 }],
    },
    s10: {
      map: "city",
      x: 59.6,
      y: 41.3,
      via: [{ x: 65.6, y: 48.2 }, { x: 63.6, y: 47 }, { x: 62, y: 45.6 }, { x: 61.7, y: 43 }, { x: 60.6, y: 41.9 }],
    },
    s11: {
      map: "city",
      x: 42.6,
      y: 47.6,
      via: [{ x: 57.5, y: 42.5 }, { x: 55.2, y: 44.4 }, { x: 52.5, y: 43 }, { x: 50.5, y: 41.5 }, { x: 47.8, y: 42.8 }, { x: 45.6, y: 46 }],
    },
    s12: {
      map: "city",
      x: 50.7,
      y: 37.8,
      via: [{ x: 57.5, y: 42.5 }, { x: 55.2, y: 44.4 }, { x: 52.5, y: 43 }, { x: 50.8, y: 40.6 }],
    },
    s13: { map: "city", x: 53.6, y: 23.5, via: [{ x: 51.2, y: 31.5 }] },
  },
  links: [
    { map: "sewers", x: 72.2, y: 56.6, to: "city", label: "On to City of Dalaran" },
    { map: "city", x: 50.8, y: 68.6, to: "sewers", label: "Back to Dalaran Sewers" },
  ],
  pois: [{ map: "sewers", x: 26.5, y: 47.9, label: "Locked door" }],
};

export default maps;
