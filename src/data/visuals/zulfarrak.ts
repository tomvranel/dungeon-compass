import type { DungeonMaps } from "@/lib/visuals";

// Blizzard's in-game map of Zul'Farrak (one map, no floors), served by Wowhead's Cataclysm Classic copy.
// Positions come from recorded spawn points of the original instance (Wrath-era database, same map bounds),
// checked against the map: Theka, Zum'rah, Bly's cages, Chief Ukorz, Velratha, Antu'sul, the gong and the
// Chief's door at their recorded spots; the Shadowpriest altar is the ring of Sandfury Shadowcasters in the
// entry canyon. The stairs-event bosses (Sezz'ziz, Nekrum) and the rares have no recorded position, so their
// steps were placed from the guide text (bottom of the pyramid stairs). Lines follow the trash spawn points.
const credit = { by: "Blizzard Entertainment, via Wowhead", url: "https://www.wowhead.com/cata/zone=1176" };

const maps: DungeonMaps = {
  maps: [{ id: "city", label: "Zul'Farrak", src: "/visuals/zulfarrak/map-city.webp", width: 1024, height: 683, credit }],
  portal: { map: "city", x: 56.6, y: 90 },
  pins: {
    // Shadowpriest altar: the ring of Shadowcasters in the canyon.
    s2: { map: "city", x: 57.4, y: 59, via: [{ x: 56.8, y: 85 }, { x: 57.8, y: 79.5 }, { x: 58.1, y: 74 }, { x: 58.7, y: 68.5 }, { x: 58.2, y: 63.5 }] },
    s3: {
      map: "city",
      x: 54.7,
      y: 27.7,
      // Up the canyon to the crossroads, then up the walled ramp at its north-east corner.
      via: [
        { x: 56.6, y: 53.5 }, { x: 55.8, y: 49 }, { x: 55, y: 45 }, { x: 57.5, y: 42.5 },
        { x: 59.3, y: 39.5 }, { x: 58, y: 35.5 }, { x: 56.5, y: 32.5 }, { x: 55.4, y: 30.5 },
      ],
    },
    // Through the crack on the east side of Theka's courtyard, across the basilisk yard to the cave.
    s4: { map: "city", x: 69, y: 25.6, via: [{ x: 57.5, y: 28.8 }, { x: 60, y: 29 }, { x: 63.5, y: 28.5 }, { x: 66.5, y: 26.5 }] },
    s5: { map: "city", x: 44, y: 15.2, via: [{ x: 51.5, y: 25.5 }, { x: 49.5, y: 23.2 }, { x: 47.3, y: 20.5 }, { x: 45.3, y: 17.8 }] },
    // Down the west side of the graveyard into the pyramid plaza, then up the stairs to the cages.
    s6: { map: "city", x: 23.7, y: 18, via: [{ x: 41.5, y: 17.5 }, { x: 38.5, y: 16.5 }, { x: 34.5, y: 16.5 }, { x: 30.5, y: 17.2 }, { x: 27.5, y: 17.6 }] },
    s7: { map: "city", x: 23.7, y: 18 },
    s8: { map: "city", x: 29.6, y: 17.6 },
    s9: { map: "city", x: 29.6, y: 17.6 },
    // Through the door Weegli blows open, up the walled road to the Chief.
    s10: { map: "city", x: 43.9, y: 35.2, via: [{ x: 32.5, y: 19.5 }, { x: 34.9, y: 21.6 }, { x: 37.5, y: 25 }, { x: 40, y: 28.5 }, { x: 42.3, y: 31.8 }] },
    // Back through the door, then south down the walled road into the pool courtyard.
    s11: {
      map: "city",
      x: 30.4,
      y: 39.5,
      via: [
        { x: 42.3, y: 31.8 }, { x: 40, y: 28.5 }, { x: 37.5, y: 25 }, { x: 34.9, y: 21.6 }, { x: 33.3, y: 23 },
        { x: 33, y: 25 }, { x: 34.5, y: 27.8 }, { x: 34.8, y: 30 }, { x: 34.8, y: 34.5 }, { x: 33.5, y: 37 },
      ],
    },
    s12: { map: "city", x: 32.8, y: 43.5, via: [{ x: 32.8, y: 40 }] },
    // Out along the pool road, across the crossroads and down the canyon to the portal.
    s13: {
      map: "city",
      x: 56.6,
      y: 90,
      via: [
        { x: 33.5, y: 43 }, { x: 35.8, y: 46.5 }, { x: 39, y: 49 }, { x: 42.5, y: 51 }, { x: 45.5, y: 48.5 },
        { x: 48.5, y: 45 }, { x: 51.5, y: 43.5 }, { x: 55, y: 45 }, { x: 55.8, y: 49 }, { x: 56.6, y: 53.5 },
        { x: 58.2, y: 63.5 }, { x: 58.7, y: 68.5 }, { x: 58.1, y: 74 }, { x: 57.8, y: 79.5 }, { x: 56.8, y: 85 },
      ],
    },
  },
  pois: [{ map: "city", x: 34.9, y: 21.4, label: "Chief's door" }],
};

export default maps;
