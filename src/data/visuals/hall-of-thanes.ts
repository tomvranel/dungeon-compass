import type { DungeonMaps } from "@/lib/visuals";

// Santiago Reyes's parchment recreation of the dungeon (Atlas de Azeroth: Forever), the 3000x2000 original
// from his site; Method's guide embeds the same drawing. Hall of Thanes is new in Forever, so there are no
// database positions: pins were placed from the guide text, Warcraft Tavern's overhead map (boss portraits:
// Faldrim at the tomb, Plunder in the pillared hall, Magmatus in the east of the cave, Durgen in the
// Reliquary) and the minimap in WT's Ghostly Attendant screenshot (she stands in the west antechamber).
const credit = {
  by: "Santiago Reyes (Atlas de Azeroth: Forever), via sreyesmaps.com",
  url: "https://sreyesmaps.com/mapas/salon-de-los-feudales-hall-of-thanes",
};

const maps: DungeonMaps = {
  maps: [{ id: "hall", label: "Hall of Thanes", src: "/visuals/hall-of-thanes/map-hall.webp", width: 1400, height: 933, credit }],
  portal: { map: "hall", x: 51.2, y: 94.5 },
  pins: {
    // The first room, with the stone coffin.
    s2: { map: "hall", x: 51, y: 82.5 },
    // West along the corridor north of the first room, then up into the antechamber.
    s3: { map: "hall", x: 42.7, y: 65.5, via: [{ x: 48.4, y: 81 }, { x: 48.3, y: 78.5 }, { x: 43.2, y: 78.5 }, { x: 43, y: 74 }] },
    // Faldrim circles the tomb in the middle of the room.
    s4: { map: "hall", x: 50.9, y: 66.7, via: [{ x: 43.3, y: 62.1 }, { x: 46.8, y: 62.1 }, { x: 48.6, y: 64.2 }] },
    // Out through the south-east gap, the east antechamber and into the east tomb hall.
    s5: {
      map: "hall",
      x: 66.5,
      y: 66.8,
      via: [{ x: 54.5, y: 71.5 }, { x: 57.2, y: 71.5 }, { x: 59.2, y: 70.5 }, { x: 59.3, y: 66.8 }, { x: 62.5, y: 66.8 }],
    },
    // North out of the tomb hall into the Dark Iron camp in the cave.
    s6: {
      map: "hall",
      x: 73.5,
      y: 45.5,
      via: [{ x: 68.5, y: 65 }, { x: 69.6, y: 62 }, { x: 69.6, y: 58 }, { x: 69.4, y: 55 }, { x: 70.5, y: 51 }],
    },
    // Back west through the cave to where it meets the dwarven halls.
    s7: { map: "hall", x: 58.5, y: 51.5, via: [{ x: 68, y: 50.5 }, { x: 63, y: 51.5 }] },
    s8: { map: "hall", x: 51, y: 51.5 },
    // North over the bridge.
    s9: { map: "hall", x: 51, y: 16.8 },
  },
  // The vault with the Treaty of Understanding: the south-west door of the Reliquary (minimap in WT's screenshot).
  pois: [{ map: "hall", x: 46.6, y: 20.8, label: "Treaty" }],
};

export default maps;
