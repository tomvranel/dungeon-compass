import type { DungeonMaps } from "@/lib/visuals";

// Blizzard's in-game maps of the instance (two floors), served by Wowhead. Positions come from recorded
// spawn points of the original Deadmines (Wrath-era database, same map bounds), checked against the maps:
// bosses at their spawn, doors and the gunpowder barrel at their object positions.
const credit = { by: "Blizzard Entertainment, via Wowhead", url: "https://www.wowhead.com/zone=1581/the-deadmines" };

const maps: DungeonMaps = {
  maps: [
    { id: "mine", label: "The mine", src: "/visuals/deadmines/map-mine.webp", width: 1009, height: 673, credit },
    { id: "cove", label: "Ironclad Cove", src: "/visuals/deadmines/map-cove.webp", width: 1009, height: 673, credit },
  ],
  portal: { map: "mine", x: 29.5, y: 13.4 },
  pins: {
    s3: { map: "mine", x: 27, y: 33, via: [{ x: 26, y: 18.5 }, { x: 24.5, y: 24 }] },
    s4: { map: "mine", x: 36.3, y: 61.3, via: [{ x: 26.5, y: 41 }, { x: 28.5, y: 49 }, { x: 29.5, y: 56 }, { x: 32.5, y: 60 }] },
    s5: { map: "mine", x: 51.7, y: 50.4, via: [{ x: 39.4, y: 60.8 }, { x: 44, y: 59.5 }, { x: 47.5, y: 55 }, { x: 50, y: 52 }] },
    s6: {
      map: "mine",
      x: 49.4,
      y: 87.3,
      via: [{ x: 39.4, y: 60.8 }, { x: 44.5, y: 62 }, { x: 46.5, y: 67.5 }, { x: 45, y: 74 }, { x: 43.8, y: 79.9 }, { x: 46.5, y: 84.5 }],
    },
    s7: {
      map: "mine",
      x: 61,
      y: 64.5,
      via: [{ x: 53.6, y: 87.3 }, { x: 56.5, y: 88.5 }, { x: 60, y: 89.5 }, { x: 62.5, y: 86 }, { x: 60.5, y: 82 }, { x: 61, y: 77 }, { x: 61, y: 74.6 }],
    },
    s8: { map: "cove", x: 30.3, y: 49.8, via: [{ x: 13.5, y: 62 }, { x: 15, y: 57 }, { x: 19, y: 54 }, { x: 25, y: 52.5 }] },
    s9: {
      map: "cove",
      x: 56.1,
      y: 26.5,
      via: [
        { x: 35, y: 48.5 }, { x: 41, y: 47.9 }, { x: 42.8, y: 40.8 }, { x: 42.5, y: 31 },
        { x: 44, y: 23.2 }, { x: 47, y: 18.7 }, { x: 51, y: 17.4 }, { x: 53.5, y: 21.3 },
      ],
    },
    s10: { map: "cove", x: 60.5, y: 36.9, via: [{ x: 58, y: 31 }] },
    s11: { map: "cove", x: 60.6, y: 45.9 },
    s12: { map: "cove", x: 67.2, y: 41 },
  },
  links: [
    { map: "mine", x: 79, y: 45.5, to: "cove", label: "On to Ironclad Cove", via: [{ x: 61.2, y: 54.7 }, { x: 63.5, y: 49 }, { x: 66, y: 44 }, { x: 68.5, y: 40.5 }, { x: 73, y: 42.5 }] },
    { map: "cove", x: 12.5, y: 70, to: "mine", label: "From the foundry" },
  ],
  pois: [{ map: "mine", x: 67.9, y: 38, label: "Gunpowder" }],
};

export default maps;
