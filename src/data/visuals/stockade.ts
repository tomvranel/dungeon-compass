import type { DungeonMaps } from "@/lib/visuals";

// Blizzard's in-game map of The Stockade (the Cataclysm Classic copy, served by Wowhead). The 2010 redesign kept the
// cell block, so the original bosses fit it: their positions are recorded spawn points from a Wrath-era database, which
// has Targorr in the cell at the far end of the first hallway, past the junction, and Bruegal Ironknuckle in a cell off
// the left wing. Route lines follow the hallway and the two wing corridors, checked against the prisoners' spawn points.
const credit = { by: "Blizzard Entertainment, via Wowhead", url: "https://www.wowhead.com/cata/zone=717" };

const maps: DungeonMaps = {
  maps: [{ id: "stockade", label: "The Stockade", src: "/visuals/stockade/map-stockade.webp", width: 1024, height: 683, credit }],
  portal: { map: "stockade", x: 50.5, y: 82 },
  pins: {
    // Up the stairs and straight down the first hallway, across the junction to the cell at its far end.
    s2: { map: "stockade", x: 49.9, y: 24.2, via: [{ x: 50.5, y: 64 }, { x: 50.2, y: 37 }, { x: 50, y: 31 }] },
    // Back to the junction, left along the wing and into Bruegal's cell.
    s3: { map: "stockade", x: 38.1, y: 24, via: [{ x: 50, y: 31 }, { x: 49.8, y: 36.2 }, { x: 44, y: 36.2 }, { x: 39.5, y: 35.4 }, { x: 39.2, y: 31 }] },
    // On to the round guard room at the end of the wing; Dextren Ward is in its far arm.
    s4: {
      map: "stockade",
      x: 14.6,
      y: 21.4,
      via: [{ x: 39.2, y: 31 }, { x: 38.6, y: 34.6 }, { x: 33, y: 34 }, { x: 28, y: 31.8 }, { x: 25.5, y: 30.2 }, { x: 22, y: 28.3 }, { x: 18.5, y: 24.8 }],
    },
    // Back along the left wing, across the junction and into the right wing to Kam's cell.
    s5: {
      map: "stockade",
      x: 69.2,
      y: 30.9,
      via: [
        { x: 18.5, y: 24.8 }, { x: 22, y: 28.3 }, { x: 25.5, y: 30.2 }, { x: 28, y: 31.8 }, { x: 33, y: 34 }, { x: 38.6, y: 34.6 },
        { x: 44, y: 36.2 }, { x: 49.8, y: 36.2 }, { x: 58, y: 37.3 }, { x: 63, y: 38.4 }, { x: 68.5, y: 40 }, { x: 69.2, y: 36 },
      ],
    },
    // Out of the cell and on to the round guard room at the end of the wing.
    s6: { map: "stockade", x: 78.2, y: 45.7, via: [{ x: 69.6, y: 36.5 }, { x: 70.3, y: 40.8 }, { x: 73.5, y: 42.6 }] },
    // Bazil Thredd is in the room's south-east arm.
    s7: { map: "stockade", x: 86.4, y: 52, via: [{ x: 82, y: 48.6 }] },
  },
};

export default maps;
