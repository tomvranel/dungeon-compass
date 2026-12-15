import type { DungeonMaps } from "@/lib/visuals";

// Santiago Reyes's parchment maps of the prison's two levels (Atlas de Azeroth: Forever), the full-size originals
// from his own site. A new Forever dungeon, so there's no Blizzard map and no database positions. Pins were placed
// from the guide text (straight ahead to Ca'zass, left to Wrex, right and down to the locked lower level) and from
// the rooms Reyes drew. His site links the two levels at the foot of the west stairs, the same spot on both maps.
// Positions are approximate.
const credit = {
  by: "Santiago Reyes (Atlas de Azeroth: Forever), via sreyesmaps.com",
  url: "https://sreyesmaps.com/mapas/la-prision-de-alcaz",
};

const maps: DungeonMaps = {
  maps: [
    { id: "main-unit", label: "Main Unit", src: "/visuals/alcaz-prison/map-main-unit.webp", width: 1400, height: 933, credit },
    { id: "max-security", label: "Maximum Security Unit", src: "/visuals/alcaz-prison/map-max-security.webp", width: 1400, height: 933, credit },
  ],
  // The portal swirl at the top of the steps into the main corridor.
  portal: { map: "main-unit", x: 35.3, y: 15.9 },
  pins: {
    // Straight ahead down the main corridor.
    s2: { map: "main-unit", x: 35.5, y: 46 },
    s3: { map: "main-unit", x: 35.4, y: 71.3 },
    // Back to the crossing, then left (east) between the cell blocks.
    s4: { map: "main-unit", x: 50.7, y: 34.1, via: [{ x: 35.5, y: 34.1 }] },
    // The round room with three cells around it.
    s5: { map: "main-unit", x: 64.2, y: 33.9 },
    // Down the west stairs, then east through the barred door.
    s6: { map: "max-security", x: 33.3, y: 55.2, via: [{ x: 24.5, y: 55.2 }] },
    // Past the door, right (south) into the round room.
    s7: { map: "max-security", x: 38.9, y: 71.6, via: [{ x: 38.9, y: 55.2 }] },
    // The largest chamber, with cells around it.
    s8: { map: "max-security", x: 63.5, y: 71.7 },
    // Folkar is chained in Katerina's room.
    s9: { map: "max-security", x: 38.9, y: 71.6 },
    // Behind the barred door north of the stairs.
    s10: { map: "main-unit", x: 24.8, y: 17.8 },
    // Mason Connery's cell is in Zarla's chamber.
    s11: { map: "max-security", x: 63.5, y: 71.7, via: [{ x: 24.5, y: 55.2 }, { x: 38.9, y: 55.2 }, { x: 38.9, y: 71.6 }] },
  },
  links: [
    // The stairs at the west junction ("a passage going down on your left"); both pins come back to it along the
    // corridor through the junction.
    { map: "main-unit", to: "max-security", x: 24.8, y: 51.5, label: "On to Maximum Security Unit", via: [{ x: 24.8, y: 34.1 }] },
    { map: "max-security", to: "main-unit", x: 24.5, y: 51.3, label: "Back to Main Unit", side: "left", via: [{ x: 38.9, y: 55.2 }, { x: 24.5, y: 55.2 }] },
  ],
  pois: [{ map: "main-unit", x: 24.8, y: 26.2, label: "Barred door" }],
};

export default maps;
