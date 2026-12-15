import type { DungeonMaps } from "@/lib/visuals";

// Blizzard's in-game map of the Armory wing (Cataclysm Classic copy served by Wowhead, zone 796 floor 3),
// which still shows the original pre-2012 layout. The map file is shared by the four wings in
// public/visuals/scarlet-monastery. Positions: Herod at his recorded spawn point (Wrath-era database, same map
// bounds); Scarlet Soldier, Protector, Guardsman and Myrmidon spawn points traced the halls. The Scarlet
// Trainees are spawned by the event and have no recorded position: their pin is at the chamber's door, where
// the group regroups to meet them.
const credit = { by: "Blizzard Entertainment, via Wowhead", url: "https://www.wowhead.com/cata/zone=796" };

const maps: DungeonMaps = {
  maps: [
    { id: "armory", label: "Scarlet Monastery Armory", src: "/visuals/scarlet-monastery/map-armory.webp", width: 1024, height: 683, credit },
  ],
  portal: { map: "armory", x: 61, y: 95.1 },
  pins: {
    s2: { map: "armory", x: 67, y: 81, via: [{ x: 63.2, y: 93.5 }, { x: 64, y: 89.5 }] },
    // The Footman's Armory, first of the two pillared halls.
    s3: {
      map: "armory",
      x: 73,
      y: 56.2,
      via: [{ x: 67.6, y: 72.5 }, { x: 67.6, y: 64 }, { x: 71, y: 64 }, { x: 71, y: 60.5 }],
    },
    s4: {
      map: "armory",
      x: 78.6,
      y: 10.8,
      via: [
        { x: 75.3, y: 55.5 }, { x: 75.3, y: 50.6 }, { x: 78.3, y: 50.6 }, { x: 78.3, y: 38.6 }, { x: 75.3, y: 38.6 },
        { x: 75.3, y: 25.6 }, { x: 67.7, y: 25.6 }, { x: 67.7, y: 20.2 }, { x: 78.7, y: 20.2 }, { x: 78.7, y: 16.5 },
      ],
    },
    // The trainees pour in through the chamber's door; regroup there.
    s5: { map: "armory", x: 78.7, y: 16 },
  },
};

export default maps;
