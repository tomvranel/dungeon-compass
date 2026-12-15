import type { DungeonMaps } from "@/lib/visuals";

// Blizzard's in-game map of the Library wing (Cataclysm Classic copy served by Wowhead, zone 796 floor 2),
// which still shows the original pre-2012 layout. The map file is shared by the four wings in
// public/visuals/scarlet-monastery. Positions: Loksey, Doan, Doan's Strongbox and the four quest books at their
// recorded spawn points (Wrath-era database, same map bounds); hound spawns confirmed the courtyard garden is
// walkable. The statues (Forever's Scarlet Banner puzzle, not in the database) are placed in the Gallery of
// Treasures, where Warcraft Tavern's Scarlet Banner map marks them along the east wall.
const credit = { by: "Blizzard Entertainment, via Wowhead", url: "https://www.wowhead.com/cata/zone=796" };

const maps: DungeonMaps = {
  maps: [
    { id: "library", label: "Scarlet Monastery Library", src: "/visuals/scarlet-monastery/map-library.webp", width: 1024, height: 683, credit },
  ],
  portal: { map: "library", x: 12.6, y: 24.8 },
  pins: {
    s2: {
      map: "library",
      x: 32.5,
      y: 61,
      via: [{ x: 14.9, y: 23.8 }, { x: 14.9, y: 17.9 }, { x: 20.8, y: 17.9 }, { x: 20.8, y: 50 }, { x: 26, y: 50.5 }],
    },
    s3: { map: "library", x: 30.8, y: 87.8, via: [{ x: 30.8, y: 70 }] },
    s4: {
      map: "library",
      x: 51.5,
      y: 27,
      via: [
        { x: 30.8, y: 71.3 }, { x: 39, y: 71.3 }, { x: 39, y: 62.5 }, { x: 45.2, y: 62.5 },
        { x: 45.2, y: 41 }, { x: 49, y: 41 }, { x: 51.5, y: 38 },
      ],
    },
    // Where the last two hallways meet: the Compendium of the Fallen and Rituals of Power lie here.
    s5: { map: "library", x: 82.8, y: 14.8, via: [{ x: 51.5, y: 20.2 }, { x: 57.5, y: 20.2 }, { x: 79.8, y: 19.5 }, { x: 82.8, y: 19 }] },
    s6: { map: "library", x: 83.2, y: 74.5, via: [{ x: 83, y: 20 }, { x: 83, y: 63 }] },
    s7: { map: "library", x: 84.4, y: 82.2 },
  },
  pois: [
    { map: "library", x: 45.4, y: 32.2, label: "Undead Threat" },
    { map: "library", x: 59.3, y: 12.2, label: "Mythology" },
    { map: "library", x: 54.8, y: 35, label: "Statues" },
  ],
};

export default maps;
