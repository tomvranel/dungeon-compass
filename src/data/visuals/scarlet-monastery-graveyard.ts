import type { DungeonMaps } from "@/lib/visuals";

// Blizzard's in-game map of the Graveyard wing (Cataclysm Classic copy served by Wowhead, zone 796 floor 1),
// which still shows the original pre-2012 layout. The map file is shared by the four wings in
// public/visuals/scarlet-monastery. Positions: Vishas and Thalnos at their recorded spawn points (Wrath-era
// database, same map bounds; Thalnos's point sits on the tomb's north wall, so his pin is moved 1.5% into the
// north hall). The rare pin is the Fallen Champion's recorded spawn in the south-west of the cloister (Azshir's
// is in the north-west, Ironspine's in the south-east). Trash spawn points were used to trace the corridors.
// The Echo grave follows Warcraft Tavern's Scarlet Banner map (south-west corner of the cloister).
const credit = { by: "Blizzard Entertainment, via Wowhead", url: "https://www.wowhead.com/cata/zone=796" };

const maps: DungeonMaps = {
  maps: [
    { id: "graveyard", label: "Scarlet Monastery Graveyard", src: "/visuals/scarlet-monastery/map-graveyard.webp", width: 1024, height: 683, credit },
  ],
  portal: { map: "graveyard", x: 84.3, y: 83 },
  pins: {
    // The torture chamber is a ring around a central pillar; the packs stand in its south half.
    s2: { map: "graveyard", x: 70.4, y: 66.6, via: [{ x: 83.2, y: 79.3 }, { x: 76, y: 79.3 }, { x: 76, y: 65.7 }, { x: 73.6, y: 65.7 }] },
    s3: { map: "graveyard", x: 71.5, y: 58.9, via: [{ x: 73.1, y: 64.3 }, { x: 73.1, y: 61 }] },
    s4: { map: "graveyard", x: 46, y: 56.4, via: [{ x: 66.8, y: 59.3 }, { x: 64.7, y: 59.3 }, { x: 64.7, y: 56.2 }, { x: 56.6, y: 56.3 }] },
    s5: { map: "graveyard", x: 35.9, y: 66.3, via: [{ x: 41, y: 59.5 }] },
    s6: { map: "graveyard", x: 28.6, y: 56.3 },
    s7: { map: "graveyard", x: 24.4, y: 52.3, via: [{ x: 27.3, y: 56.3 }, { x: 27.3, y: 52.3 }] },
  },
  pois: [{ map: "graveyard", x: 30.1, y: 66.7, label: "Echo grave" }],
};

export default maps;
