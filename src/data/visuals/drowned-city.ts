import type { DungeonMaps } from "@/lib/visuals";

// Santiago Reyes's "Atlas de Azeroth: Forever" maps (sreyesmaps.com), uncropped: the city, and the flooded
// Atal'Byzal below it (drawn turned about 45 degrees clockwise from the game's north). No recorded positions
// exist, so pins were placed from the guide text and Warcraft Tavern's screenshots: their minimaps were matched
// against Warcraft Tavern's overhead render of the dungeon, and the matches carried over to these maps through
// shared landmarks (the central pool, ships, temples). Atal'Byzal's way in (the pool at the end of the naga
// corridor, then the big flooded hall) and the shipwreck south of the Abyssal Dais (a hull shape on two
// minimaps, not drawn on the map) are inferred, not seen.
const credit = {
  by: "Santiago Reyes (Atlas de Azeroth: Forever), via sreyesmaps.com",
  url: "https://sreyesmaps.com/mapas/la-ciudad-ahogada",
};

const maps: DungeonMaps = {
  maps: [
    { id: "city", label: "The Drowned City", src: "/visuals/drowned-city/map-city.webp", width: 1400, height: 933, credit },
    { id: "atal-byzal", label: "Atal'Byzal", src: "/visuals/drowned-city/map-atal-byzal.webp", width: 1400, height: 933, credit },
  ],
  portal: { map: "city", x: 84.2, y: 51.8 },
  pins: {
    s2: { map: "city", x: 77.6, y: 45.4, via: [{ x: 81.6, y: 49.6 }, { x: 79.6, y: 47.6 }] },
    s3: { map: "city", x: 70.8, y: 49.6, via: [{ x: 75.4, y: 44 }, { x: 73.2, y: 44.4 }, { x: 71.7, y: 46.6 }] },
    s4: {
      map: "city",
      x: 65,
      y: 62.8,
      via: [
        { x: 70, y: 52.6 },
        { x: 69.8, y: 53.85 },
        { x: 68.5, y: 53.9 },
        { x: 67.6, y: 54.1 },
        { x: 66, y: 55.2 },
        { x: 66.1, y: 56.1 },
        { x: 66.68, y: 57.6 },
        { x: 66.65, y: 60.4 },
        { x: 66.5, y: 61.5 },
        { x: 65.6, y: 61.7 },
      ],
    },
    s5: {
      map: "city",
      x: 55.5,
      y: 65.3,
      via: [
        { x: 63.6, y: 64.6 },
        { x: 61.8, y: 67.3 },
        { x: 60.8, y: 66.95 },
        { x: 60.75, y: 65.75 },
        { x: 60.1, y: 64.6 },
        { x: 57, y: 64.5 },
        { x: 56, y: 64.8 },
      ],
    },
    s6: { map: "city", x: 55.6, y: 76, via: [{ x: 55.5, y: 67.4 }, { x: 55.5, y: 70.6 }, { x: 55.5, y: 73.4 }] },
    s7: {
      map: "atal-byzal",
      x: 66.6,
      y: 55.2,
      via: [
        { x: 33.2, y: 77.4 },
        { x: 35.6, y: 76.7 },
        { x: 37.8, y: 73.8 },
        { x: 37.1, y: 70.8 },
        { x: 35.2, y: 67.6 },
        { x: 35.3, y: 64.2 },
        { x: 37.8, y: 61.6 },
        { x: 39.7, y: 57.8 },
        { x: 40.9, y: 54.6 },
        { x: 42.2, y: 51.8 },
        { x: 43.8, y: 49.3 },
        { x: 45.4, y: 49.95 },
        { x: 46.25, y: 51.35 },
        { x: 47.2, y: 51.75 },
        { x: 48.2, y: 50.7 },
        { x: 49.3, y: 48.9 },
        { x: 50.8, y: 45.8 },
        { x: 55.6, y: 45.6 },
        { x: 60.6, y: 50.4 },
        { x: 62.6, y: 50.45 },
        { x: 64.4, y: 52.4 },
      ],
    },
    s8: {
      map: "city",
      x: 52.6,
      y: 72.2,
      via: [
        { x: 54.5, y: 79.3 },
        { x: 52.9, y: 79.7 },
        { x: 51.8, y: 79.4 },
        { x: 51.6, y: 77.2 },
        { x: 51.8, y: 75 },
      ],
    },
    s9: { map: "city", x: 51.6, y: 64.2, via: [{ x: 52.5, y: 69.2 }, { x: 52.4, y: 67.2 }] },
    s10: {
      map: "city",
      x: 51.6,
      y: 38.4,
      via: [
        { x: 49.6, y: 63.8 },
        { x: 47.6, y: 62 },
        { x: 45.6, y: 59.7 },
        { x: 44.6, y: 58.3 },
        { x: 44.2, y: 53.8 },
        { x: 44.2, y: 50 },
        { x: 44.8, y: 46.6 },
        { x: 49.5, y: 43.6 },
        { x: 51, y: 41.6 },
      ],
    },
    s11: {
      map: "city",
      x: 55.4,
      y: 32.6,
      via: [
        { x: 52.1, y: 34.8 },
        { x: 52.6, y: 32.8 },
        { x: 53.8, y: 32.2 },
      ],
    },
    s12: {
      map: "city",
      x: 42.7,
      y: 54,
      via: [
        { x: 53.8, y: 32.2 },
        { x: 52.6, y: 32.8 },
        { x: 52.1, y: 34.8 },
        { x: 51.6, y: 38.4 },
        { x: 51, y: 41.6 },
        { x: 49.5, y: 43.6 },
        { x: 44.8, y: 46.6 },
        { x: 44.2, y: 50 },
      ],
    },
    s13: { map: "city", x: 35.2, y: 54.2, via: [{ x: 40.8, y: 54.1 }, { x: 38.2, y: 54.1 }] },
    s14: {
      map: "city",
      x: 20.7,
      y: 54.2,
      via: [
        { x: 32.7, y: 53.9 },
        { x: 31.3, y: 54.9 },
        { x: 30.1, y: 56.2 },
        { x: 25.6, y: 56.9 },
        { x: 24.7, y: 56.85 },
        { x: 24.65, y: 55.3 },
        { x: 23.6, y: 53.9 },
      ],
    },
    s15: { map: "city", x: 19.6, y: 62.4, via: [{ x: 20.6, y: 58 }] },
  },
  links: [
    // Into the grey pool at the end of the corridor: over the light ledge where it meets the post, not the broken wall.
    {
      map: "city",
      x: 58.6,
      y: 83.8,
      to: "atal-byzal",
      label: "On to Atal'Byzal",
      via: [{ x: 56.5, y: 78.5 }, { x: 57.15, y: 79.75 }, { x: 57.2, y: 81.3 }],
    },
    { map: "atal-byzal", x: 29.6, y: 77.4, to: "city", label: "Back to The Drowned City" },
  ],
  pois: [
    { map: "city", x: 50.3, y: 69.2, label: "Pearl" },
    { map: "city", x: 55.2, y: 42.6, label: "Tablet" },
  ],
};

export default maps;
