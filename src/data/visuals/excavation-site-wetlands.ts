import type { DungeonMaps } from "@/lib/visuals";

// Santiago Reyes's parchment recreation (Atlas de Azeroth: Forever), version 2.0 of October 2026, the 3000x2000
// original from his site. Method's guide still embeds his version 1, which is drawn turned around (entrance on the
// left); version 2.0 has the same north-up layout as the game and as Warcraft Tavern's overhead render.
// The dungeon is new in Forever, so there are no database positions. Pins were placed from the guide text,
// Warcraft Tavern's overhead render (boss portraits) and the minimaps in WT's screenshots, matched against that
// render: Saltspine's fight, the dig site, the Highland Horror kill, the Relic Guardian's corpse and Ardin's
// scaffold. The drawing is stylised (the marsh and the thicket path are stretched), so spots are approximate.
const credit = {
  by: "Santiago Reyes (Atlas de Azeroth: Forever), via sreyesmaps.com",
  url: "https://sreyesmaps.com/mapas/sitio-de-excavacion-los-humedales",
};

const maps: DungeonMaps = {
  maps: [
    { id: "site", label: "Excavation Site: Wetlands", src: "/visuals/excavation-site-wetlands/map-site.webp", width: 1400, height: 933, credit },
  ],
  portal: { map: "site", x: 88.7, y: 25.7 },
  pins: {
    // Down the trail west of the entrance and into the north-east corner of the marsh.
    s2: {
      map: "site",
      x: 63.5,
      y: 31.5,
      via: [{ x: 86.5, y: 22.6 }, { x: 80.5, y: 22.9 }, { x: 76.8, y: 22.4 }, { x: 73.1, y: 22.4 }, { x: 69.4, y: 24.6 }, { x: 66.8, y: 27.2 }],
    },
    // Saltspine roams the west half of the marsh; the islets are the dry spots.
    s3: { map: "site", x: 50.5, y: 42, via: [{ x: 60, y: 38.6 }, { x: 55, y: 40.4 }] },
    // Out of the water at the little jetty on the west shore, where the thicket path starts.
    s4: { map: "site", x: 41.2, y: 48.3, via: [{ x: 46.6, y: 45.8 }, { x: 44, y: 48.3 }] },
    // Shadetooth's patrol on the clear path (Warcraft Tavern shows him in the east half of the thicket).
    s5: { map: "site", x: 36, y: 48 },
    // Along the winding path to the Dragonmaw camp; Daewyn's tent stands by the bones, just west of the big frame.
    s6: {
      map: "site",
      x: 7.9,
      y: 46.2,
      via: [
        { x: 34.1, y: 48.6 },
        { x: 32.6, y: 51 },
        { x: 31.9, y: 53 },
        { x: 30.4, y: 51.5 },
        { x: 29.5, y: 47 },
        { x: 28.7, y: 43.6 },
        { x: 27.4, y: 43 },
        { x: 25.9, y: 43.4 },
        { x: 25.3, y: 47 },
        { x: 24.4, y: 50.4 },
        { x: 22.2, y: 50.8 },
        { x: 19.8, y: 49.2 },
        { x: 16.8, y: 48.2 },
        { x: 13.1, y: 47.7 },
        { x: 9.8, y: 47.1 },
      ],
    },
    // Up the path north of the camp to the clearing with the Oil Slimes.
    s7: { map: "site", x: 8.4, y: 37.2, via: [{ x: 8, y: 42.5 }, { x: 7.9, y: 40 }] },
    // The trail south from the camp.
    s8: {
      map: "site",
      x: 13.6,
      y: 67.4,
      via: [{ x: 9, y: 49.5 }, { x: 8.7, y: 53 }, { x: 8.7, y: 57.1 }, { x: 9.2, y: 61.6 }, { x: 10.5, y: 64.3 }, { x: 12.2, y: 66.3 }],
    },
    // Ardin's wooden scaffold, where the trail reaches the arena (Warcraft Tavern's screenshot minimap).
    s9: {
      map: "site",
      x: 32.6,
      y: 73.6,
      via: [{ x: 15.3, y: 68.8 }, { x: 18.3, y: 71 }, { x: 21.6, y: 72.1 }, { x: 25, y: 72.1 }, { x: 27.9, y: 72.7 }, { x: 30.1, y: 72.6 }],
    },
    // The Relic Guardian stands dormant on the crossed planks; the panel is at a pillar on his right.
    s10: { map: "site", x: 30.9, y: 67.8 },
  },
};

export default maps;
