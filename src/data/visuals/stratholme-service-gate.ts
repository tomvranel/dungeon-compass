import type { DungeonMaps } from "@/lib/visuals";

// Blizzard's in-game map of Stratholme's undead side, The Gauntlet (Cataclysm Classic copy served by Wowhead, zone
// 2017 floor 2). The file lives in public/visuals/stratholme, shared with the Main Gate wing (floor 1).
// Positions: recorded spawn points (Wrath-era database) for Aurius, the first Gauntlet Gate, Nerub'enkan, Anastari,
// Maleki and Baron Rivendare, and one of Stonespine's patrol points. The line passes the recorded second Gauntlet
// Gate, Slaughter Square gates and Slaughter House doors. Placed from the map: Barthilas (the map's skull on the
// road into Slaughter Square, where the guide says he waits; his recorded spawn is his start by the chapel) and
// Ramstein and the Mindless Undead (the map's skull in the middle of the square).
const credit = { by: "Blizzard Entertainment, via Wowhead", url: "https://www.wowhead.com/cata/zone=2017" };

const maps: DungeonMaps = {
  maps: [
    { id: "gauntlet", label: "The Gauntlet", src: "/visuals/stratholme/map-gauntlet.webp", width: 1024, height: 683, credit },
  ],
  portal: { map: "gauntlet", x: 65.7, y: 90.6 },
  pins: {
    // Up the entrance passage, through the Service Entrance gate and into Alonsus Chapel.
    s2: {
      map: "gauntlet",
      x: 67.8,
      y: 72.9,
      via: [
        { x: 66.3, y: 87.8 }, { x: 68.6, y: 85.8 }, { x: 68.3, y: 82 }, { x: 67.4, y: 79.8 }, { x: 65, y: 76.5 },
        { x: 65, y: 74.2 },
      ],
    },
    // The first of the two Gauntlet Gates on the street north out of Elders' Square.
    s3: { map: "gauntlet", x: 63.3, y: 65.9, via: [{ x: 65, y: 74.2 }, { x: 63.8, y: 70 }] },
    // Through the second gate into the Gauntlet, then left to the green ziggurat.
    s4: {
      map: "gauntlet",
      x: 56.4,
      y: 46.9,
      via: [
        { x: 62.6, y: 61.5 }, { x: 62.5, y: 57.7 }, { x: 63.8, y: 53.5 }, { x: 61, y: 50 }, { x: 58.5, y: 48 },
      ],
    },
    // Stonespine's recorded patrol crosses the plaza north of the Gauntlet's central block.
    s5: {
      map: "gauntlet",
      x: 63,
      y: 26.5,
      via: [
        { x: 58.5, y: 44 }, { x: 58.7, y: 36 }, { x: 59.3, y: 30.5 }, { x: 60.6, y: 29.8 }, { x: 61.8, y: 28.2 },
      ],
    },
    // Back across the south plaza to the orange ziggurat.
    s6: {
      map: "gauntlet",
      x: 75,
      y: 46.8,
      via: [
        { x: 58.5, y: 48 }, { x: 61, y: 50 }, { x: 64.5, y: 51.3 }, { x: 68, y: 51 }, { x: 71.5, y: 48.5 },
      ],
    },
    // North up the east street to the blue ziggurat.
    s7: {
      map: "gauntlet",
      x: 68.2,
      y: 19.9,
      via: [
        { x: 72.2, y: 45 }, { x: 70.6, y: 41.5 }, { x: 69.9, y: 37 }, { x: 69.1, y: 32.5 }, { x: 68.3, y: 28.5 },
        { x: 67.8, y: 25 },
      ],
    },
    // The map's skull on the road to Slaughter Square.
    s8: { map: "gauntlet", x: 56.6, y: 15.8, via: [{ x: 66.6, y: 23.5 }, { x: 62, y: 23 }, { x: 58.6, y: 19.8 }] },
    // Through the two gates into the square.
    s9: { map: "gauntlet", x: 46.5, y: 12.5, via: [{ x: 53.9, y: 19.3 }, { x: 50.4, y: 19.7 }, { x: 48, y: 17 }] },
    // The map's skull in the middle of the square.
    s10: { map: "gauntlet", x: 45.1, y: 20.1 },
    s11: { map: "gauntlet", x: 45.1, y: 20.1 },
    // Through the Slaughter House doors.
    s12: { map: "gauntlet", x: 37.2, y: 19.9, via: [{ x: 42.4, y: 20.4 }, { x: 40, y: 20.4 }] },
  },
};

export default maps;
