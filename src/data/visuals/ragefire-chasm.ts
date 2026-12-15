import type { DungeonMaps } from "@/lib/visuals";

// Blizzard's in-game map of the original Ragefire Chasm (the Cataclysm Classic copy, from before the 2012 redesign),
// served by Wowhead. Boss positions are recorded spawn points from a Wrath-era database, checked against the map
// (Taragaman and Bazzalan nudged half a percent or less onto the map's own skulls). That database still has Oggleflint
// and Maur Grimtotem's corpse in the small round chamber, as the guide describes; the skull this map draws in the trogg
// cavern marks where Cataclysm moved Oggleflint, so the trogg-cavern pin covers it. Route lines were traced along the
// corridors with trogg, Earthborer, elemental and Searing Blade spawn points. Which side path climbs to Oggleflint (the
// first, narrow one on the right) comes from the guide text and older guides, and the low-wall shortcut from Jergosh up
// to Bazzalan is placed from the guide text.
const credit = { by: "Blizzard Entertainment, via Wowhead", url: "https://www.wowhead.com/cata/zone=2437" };

const maps: DungeonMaps = {
  maps: [{ id: "chasm", label: "Ragefire Chasm", src: "/visuals/ragefire-chasm/map-chasm.webp", width: 1024, height: 683, credit }],
  portal: { map: "chasm", x: 61, y: 7.3 },
  pins: {
    s2: { map: "chasm", x: 67.3, y: 12.3, via: [{ x: 64, y: 8 }] },
    // Down the long central ramp into the trogg cavern.
    s3: {
      map: "chasm",
      x: 69.5,
      y: 64.9,
      via: [
        { x: 66.2, y: 17 }, { x: 65.5, y: 23 }, { x: 65.5, y: 30 }, { x: 65.5, y: 38 }, { x: 65.5, y: 46 },
        { x: 65.7, y: 54 }, { x: 66.2, y: 59.5 }, { x: 67.8, y: 62.5 },
      ],
    },
    // The narrow trogg path along the lava, back up beside the ramp, to the round chamber.
    s4: {
      map: "chasm",
      x: 56.1,
      y: 38,
      via: [
        { x: 67.6, y: 66.9 }, { x: 65.5, y: 66.9 }, { x: 63.5, y: 65.4 }, { x: 62.6, y: 62 }, { x: 62.5, y: 57.5 },
        { x: 62.8, y: 52.5 }, { x: 61.4, y: 47.5 }, { x: 61.1, y: 43 }, { x: 61.1, y: 39.8 }, { x: 60.2, y: 37.7 },
        { x: 58.6, y: 37.8 },
      ],
    },
    // The second ramp up from the cavern's far side, then west into the elemental cavern.
    s5: {
      map: "chasm",
      x: 52.8,
      y: 30.8,
      via: [
        { x: 67.8, y: 67.3 }, { x: 65.4, y: 69.4 }, { x: 62.5, y: 70.6 }, { x: 60.8, y: 69 }, { x: 60.2, y: 64 },
        { x: 60.2, y: 57 }, { x: 60.3, y: 51 }, { x: 59.8, y: 46 }, { x: 59.4, y: 41.5 }, { x: 60, y: 36.5 },
        { x: 59.6, y: 33.5 }, { x: 58.2, y: 31 }, { x: 55.6, y: 29.6 },
      ],
    },
    s6: { map: "chasm", x: 48.6, y: 50.6, via: [{ x: 51.6, y: 35 }, { x: 51.2, y: 41 }, { x: 52.2, y: 46.5 }, { x: 51.4, y: 49.8 }] },
    // Down the ring walkway and in along the east arm to the central platform.
    s7: { map: "chasm", x: 41, y: 58, via: [{ x: 48.9, y: 55 }, { x: 48.9, y: 60 }, { x: 47, y: 61.5 }, { x: 44.3, y: 59.6 }, { x: 42.5, y: 58.5 }] },
    s8: {
      map: "chasm",
      x: 33,
      y: 84.5,
      via: [
        { x: 41, y: 62.5 }, { x: 41, y: 66.6 }, { x: 38, y: 67.8 }, { x: 34.2, y: 68.1 }, { x: 31.8, y: 69.5 },
        { x: 31.5, y: 73 }, { x: 32.4, y: 76.5 }, { x: 32.6, y: 80.5 },
      ],
    },
    // Shortcut: along the low wall behind Jergosh, which ramps up onto Bazzalan's walkway.
    s9: { map: "chasm", x: 41.8, y: 86.6, via: [{ x: 33.6, y: 87.9 }, { x: 36.3, y: 88.7 }, { x: 38.8, y: 89 }, { x: 40.5, y: 88 }] },
  },
};

export default maps;
