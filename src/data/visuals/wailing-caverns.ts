import type { DungeonMaps } from "@/lib/visuals";

// Wowhead's render of the Classic instance, cropped to the caves and brightened. Blizzard's modern map
// leaves out the Classic east wing (where Lord Pythas and Skum stand), so it isn't used here.
// Positions: recorded spawn points of the original caves, fitted onto this render (all 209 land inside
// the tunnels); route lines were traced along the tunnels with those spawn points as a guide.
const maps: DungeonMaps = {
  maps: [
    {
      id: "caves",
      label: "Wailing Caverns",
      src: "/visuals/wailing-caverns/map.webp",
      width: 1270,
      height: 826,
      credit: { by: "Blizzard Entertainment, via Wowhead (WoW Classic map)", url: "https://www.wowhead.com/classic/zone=718/wailing-caverns" },
    },
  ],
  portal: { map: "caves", x: 46.7, y: 58.3 },
  pins: {
    s2: { map: "caves", x: 45.8, y: 53.8 },
    s3: { map: "caves", x: 28.6, y: 31.9, via: [{ x: 41.8, y: 51.7 }, { x: 37.7, y: 44 }, { x: 35.8, y: 31.4 }, { x: 34.3, y: 28.5 }] },
    s4: {
      map: "caves",
      x: 16.5,
      y: 57.7,
      via: [
        { x: 27.7, y: 33.3 }, { x: 27.7, y: 41.5 }, { x: 25.8, y: 44.4 }, { x: 21, y: 43.5 }, { x: 18.5, y: 39 },
        { x: 17.5, y: 29 }, { x: 13, y: 25.5 }, { x: 7, y: 29.5 }, { x: 9, y: 38 }, { x: 10.5, y: 46 }, { x: 13.5, y: 51 },
      ],
    },
    // Jump down into the pit, then back out to the stream.
    s5: { map: "caves", x: 44.5, y: 37.5, via: [{ x: 14, y: 47 }, { x: 19, y: 43.5 }, { x: 24.5, y: 43.5 }, { x: 30, y: 40.5 }, { x: 37, y: 37.5 }] },
    s6: {
      map: "caves",
      x: 84,
      y: 28.6,
      via: [
        { x: 47.5, y: 42.5 }, { x: 49.1, y: 42.5 }, { x: 57.9, y: 47.8 }, { x: 67, y: 60.9 }, { x: 68.2, y: 60.9 }, { x: 69.2, y: 54.1 },
        { x: 72.6, y: 51.7 }, { x: 73.9, y: 44.9 }, { x: 78.6, y: 40.1 }, { x: 78.9, y: 35.3 }, { x: 83, y: 31.4 },
      ],
    },
    s7: {
      map: "caves",
      x: 91.4,
      y: 78.5,
      via: [{ x: 84, y: 31.9 }, { x: 86.2, y: 36.2 }, { x: 85.2, y: 41.5 }, { x: 85.8, y: 50.7 }, { x: 83.6, y: 54.1 }, { x: 82.7, y: 58.5 }, { x: 84, y: 60.4 }, { x: 84.9, y: 68.6 }],
    },
    s8: { map: "caves", x: 61.7, y: 52.9, via: [{ x: 84.6, y: 68.1 }, { x: 84, y: 64.7 }, { x: 74.8, y: 52.2 }, { x: 70.1, y: 52.7 }, { x: 67.9, y: 60.4 }, { x: 66.7, y: 60.4 }] },
    s9: { map: "caves", x: 55.9, y: 46.9, via: [{ x: 59.1, y: 49.3 }] },
    // Jump into the pool behind Verdan, which drops you near the entrance and the Disciple.
    s10: { map: "caves", x: 45.8, y: 53.8, via: [{ x: 52.5, y: 50.5 }, { x: 49, y: 54 }] },
    s11: {
      map: "caves",
      x: 34.5,
      y: 16.4,
      via: [{ x: 41.8, y: 51.7 }, { x: 37.7, y: 44 }, { x: 37.7, y: 40.1 }, { x: 35.8, y: 35.7 }, { x: 37.4, y: 31.4 }, { x: 37.4, y: 21.7 }],
    },
  },
  labels: [{ map: "caves", x: 13, y: 17.5, text: "Pit of Fangs" }],
};

export default maps;
