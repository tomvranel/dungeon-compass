import type { DungeonMaps } from "@/lib/visuals";

// Blizzard's in-game map of the Cathedral wing (Cathedral floor of the Cataclysm Classic map served by Wowhead,
// zone 796 floor 4), which still shows the original pre-2012 layout. The map file is shared by the four wings
// in public/visuals/scarlet-monastery. Positions: Mograine and Fairbanks at their recorded spawn points
// (Wrath-era database, same map bounds; Whitemane's is in the round room behind the altar); Myrmidon, Wizard,
// Monk, Champion and Abbot spawn points traced the courtyard sides and the nave. The courtyard line takes the
// west side, past the stairs beside the long pool; the back-hallway pin is at the small chambers at the west
// end of the transept, where the database has a few more Monks.
const credit = { by: "Blizzard Entertainment, via Wowhead", url: "https://www.wowhead.com/cata/zone=796" };

const maps: DungeonMaps = {
  maps: [
    { id: "cathedral", label: "Scarlet Monastery Cathedral", src: "/visuals/scarlet-monastery/map-cathedral.webp", width: 1024, height: 683, credit },
  ],
  portal: { map: "cathedral", x: 62.2, y: 92 },
  pins: {
    s2: { map: "cathedral", x: 49.1, y: 80.5, via: [{ x: 60.5, y: 90.5 }, { x: 60.5, y: 87.4 }, { x: 49.1, y: 87.4 }, { x: 49.1, y: 84 }] },
    // Up the west side of the courtyard to the cathedral doors, leaving the east side alone.
    s3: {
      map: "cathedral",
      x: 49.1,
      y: 38.7,
      via: [
        { x: 46, y: 77.5 }, { x: 45.8, y: 70 }, { x: 46.2, y: 67 }, { x: 46.2, y: 64 }, { x: 43.9, y: 62.5 },
        { x: 43.9, y: 53.5 }, { x: 46.5, y: 50 }, { x: 49, y: 47.8 }, { x: 49, y: 44.5 },
      ],
    },
    s4: { map: "cathedral", x: 55.4, y: 26.1, via: [{ x: 49.1, y: 31 }, { x: 56.2, y: 30.3 }, { x: 56.2, y: 27.3 }] },
    s5: { map: "cathedral", x: 49.1, y: 27.2 },
    s6: { map: "cathedral", x: 42.9, y: 25.3, via: [{ x: 47.5, y: 29.8 }, { x: 42.9, y: 29.8 }] },
  },
};

export default maps;
