import type { DungeonMaps } from "@/lib/visuals";

// Blizzard's in-game map of the instance (one floor, the Cataclysm Classic copy of the original layout), served by
// Wowhead; Method's guide map is the same picture. Mordresh, Glutton, Amnennar, Belnistrasz and the Quilboar Idol sit
// at their recorded spawn points (Wrath-era database, same map bounds), and the bosses land on Blizzard's own skull
// markers. Tuten'kash is summoned by the gong, so his pin is Blizzard's skull in the Caller's Chamber; the gong is
// recorded against the chamber's north wall, under the printed name, so its marker sits just inside the room. The
// lines were traced through the map's open ground, treating every drawn line as a wall, and checked against
// Belnistrasz's recorded escort path and the recorded trash spawns: over the top of the first thorn wall, through the
// Caller's Chamber, into the Bone Pile from its north side, west along the long thorn corridor, and round the Spiral
// of Thorns, which the map draws as one continuous spiral path from Glutton's corner up to Amnennar's plateau.
const credit = { by: "Blizzard Entertainment, via Wowhead", url: "https://www.wowhead.com/cata/zone=722" };

const p = (x: number, y: number) => ({ x, y });
// The way from the entrance tunnels over the first thorn wall and down to the Caller's Chamber door.
const toChamber = [
  p(39.2, 22.7), p(41.4, 19), p(43.8, 18.4), p(44.9, 19.8), p(45.1, 22), p(44, 25.5), p(42.7, 27.7), p(42.7, 29.6),
  p(43.8, 31.2), p(46.7, 33.4), p(50.1, 33.8), p(52.7, 29.3), p(54.8, 28.6), p(57.2, 30.7),
];
// From the chamber's far door, round the bend and up through the Murder Pens to Belnistrasz's cell.
const toCell = [
  p(60.9, 38.4), p(63.7, 41), p(66.2, 41.6), p(68.4, 40.6), p(69.4, 39), p(69, 37.6), p(68.2, 34.7), p(68.2, 33.4),
  p(70.1, 31.5), p(74.9, 26.4), p(74.9, 23.9), p(77.5, 20.5),
];
const fromCell = [...toCell].reverse();

const maps: DungeonMaps = {
  maps: [{ id: "downs", label: "Razorfen Downs", src: "/visuals/razorfen-downs/map-downs.webp", width: 1024, height: 683, credit }],
  portal: { map: "downs", x: 23.5, y: 19 },
  pins: {
    s2: { map: "downs", x: 38.6, y: 25.8, via: [p(29.1, 19.2), p(30.9, 18.2), p(32.8, 18.3), p(35.5, 21)] },
    s3: { map: "downs", x: 59, y: 35, via: toChamber },
    // Straight through the Caller's Chamber, the way Belnistrasz walks it.
    s4: { map: "downs", x: 78.4, y: 16.8, via: [...toChamber, ...toCell] },
    // Belnistrasz's own route back from his cell to the idol.
    s5: { map: "downs", x: 46.5, y: 22.6, via: [...fromCell, ...[...toChamber].reverse().slice(0, 9)] },
    s6: {
      map: "downs",
      x: 85.8,
      y: 45.7,
      via: [
        ...fromCell.slice(0, 7),
        p(70.5, 38.7), p(74, 37.2), p(76.8, 34.4), p(79.2, 34.3), p(82.8, 36.6), p(83.7, 38.1), p(83.7, 43),
      ],
    },
    s7: {
      map: "downs",
      x: 33.5,
      y: 65.1,
      via: [
        p(83.7, 43), p(83.7, 38.1), p(82.8, 36.6), p(79.2, 34.3), p(76.8, 34.4), p(74.5, 36.6), p(74.5, 37.9), p(75.6, 40),
        p(75.9, 42.9), p(75.1, 44.1), p(73.8, 44.1), p(70.5, 49.3), p(68.1, 51), p(63.6, 51), p(61.6, 50.2), p(55.9, 46),
        p(53.9, 45.2), p(48.2, 44.9), p(45.8, 43.3), p(40.4, 43.3), p(39.2, 44.7), p(36.1, 45.8), p(32.8, 52.9), p(33.7, 61.1),
      ],
    },
    s8: {
      map: "downs",
      x: 52.4,
      y: 64.3,
      via: [p(33.2, 68.8), p(35.1, 71.7), p(37.5, 73.1), p(38.9, 74.7), p(41.7, 74.7), p(43.4, 75.8), p(46.1, 75.5), p(48.9, 71.2), p(51.6, 65.4)],
    },
    s9: {
      map: "downs",
      x: 45,
      y: 59.1,
      via: [
        p(52.7, 56.5), p(50.1, 52.6), p(45, 51.4), p(42.3, 48.6), p(40.1, 48.8), p(38.7, 49.9), p(37.1, 52.4), p(37.6, 57.8),
        p(37.4, 64), p(40, 68.5), p(47.4, 67.8), p(49.4, 63.7), p(49.4, 57.5), p(47.6, 55.1), p(44.6, 53.7), p(41.7, 53.6),
        p(40.2, 55.8), p(39.9, 61.1), p(41.5, 63.1),
      ],
    },
  },
  pois: [{ map: "downs", x: 59.7, y: 30.4, label: "Gong" }],
};

export default maps;
