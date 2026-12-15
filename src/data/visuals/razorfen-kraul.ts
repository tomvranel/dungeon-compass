import type { DungeonMaps } from "@/lib/visuals";

// Blizzard's in-game map of the instance (one floor, the Cataclysm Classic copy of the original layout), served by
// Wowhead; Method's guide map is the same picture. Every boss and Willix sit at their recorded spawn points (Wrath-era
// database, same map bounds): Ramtusk, Jargba and Agathelos land on Blizzard's own skull markers and Aggem just below
// his. Charlga's recorded spawn, and the Death's Head Priests guarding her, are in the camp at the top of the ramp on
// the western loop; Blizzard's green skull sits in the walled-off pocket just west of it. Roogug has no skull on the
// map. The bat caves pin is placed among the recorded Kraul Bat spawns. The lines follow Willix's recorded escort path
// through the entrance tunnels and the middle of the Kraul, a few trash spawns and the bridges drawn on the map;
// elsewhere they keep to the open ground between the drawn bramble walls.
const credit = { by: "Blizzard Entertainment, via Wowhead", url: "https://www.wowhead.com/cata/zone=491" };

const maps: DungeonMaps = {
  maps: [{ id: "kraul", label: "Razorfen Kraul", src: "/visuals/razorfen-kraul/map-kraul.webp", width: 1024, height: 683, credit }],
  portal: { map: "kraul", x: 71.4, y: 83.5 },
  pins: {
    s2: {
      map: "kraul",
      x: 64.8,
      y: 42.1,
      via: [
        { x: 66.9, y: 82 },
        { x: 63.4, y: 80.4 },
        { x: 62.3, y: 77.9 },
        { x: 62.2, y: 73 },
        { x: 63.7, y: 71.1 },
        { x: 67.4, y: 69.9 },
        { x: 70.6, y: 66.9 },
        { x: 70, y: 62 },
        { x: 68.8, y: 59.9 },
        { x: 66.8, y: 57.6 },
        { x: 66.6, y: 56 },
        { x: 67.3, y: 54 },
        { x: 68.6, y: 52.3 },
        { x: 69, y: 50 },
        { x: 67.6, y: 47.5 },
        { x: 66.2, y: 45 },
      ],
    },
    s3: {
      map: "kraul",
      x: 80.8,
      y: 54.5,
      via: [
        { x: 66.2, y: 45 },
        { x: 67.6, y: 47.5 },
        { x: 69, y: 50 },
        { x: 68.6, y: 52.3 },
        { x: 67.3, y: 54 },
        { x: 66.6, y: 56 },
        { x: 66.8, y: 57.6 },
        { x: 68.8, y: 59.9 },
        { x: 70, y: 62 },
        { x: 70.6, y: 63.5 },
        { x: 72.5, y: 66.3 },
        { x: 76, y: 66.2 },
        { x: 79.2, y: 63.7 },
        { x: 81.3, y: 59 },
      ],
    },
    s4: { map: "kraul", x: 87.9, y: 41.4, via: [{ x: 83, y: 51.5 }, { x: 84.8, y: 47.5 }] },
    s5: {
      map: "kraul",
      x: 56.9,
      y: 29.8,
      via: [
        { x: 84, y: 39 },
        { x: 80, y: 36.8 },
        { x: 75, y: 34.8 },
        { x: 70.5, y: 35.2 },
        { x: 65.5, y: 35.4 },
        { x: 61.5, y: 34.2 },
      ],
    },
    // Halmgar's spot is on the walkway the route takes west, so his dotted line lies under the main one.
    s6: {
      map: "kraul",
      x: 49.6,
      y: 47.3,
      via: [
        { x: 57.5, y: 35 },
        { x: 57.6, y: 41.6 },
        { x: 57, y: 43.8 },
        { x: 55.5, y: 44.8 },
        { x: 52, y: 46.1 },
      ],
    },
    s7: {
      map: "kraul",
      x: 14.5,
      y: 56.5,
      via: [
        { x: 57.5, y: 35 },
        { x: 57.6, y: 41.6 },
        { x: 57, y: 43.8 },
        { x: 55.5, y: 44.8 },
        { x: 52, y: 46.1 },
        { x: 49.6, y: 47.3 },
        { x: 47.5, y: 48 },
        { x: 44.2, y: 51.8 },
        { x: 42.3, y: 53.3 },
        { x: 40, y: 52.9 },
        { x: 37.5, y: 52.2 },
        { x: 34, y: 50.4 },
        { x: 30.3, y: 49 },
        { x: 26.5, y: 48.6 },
        { x: 23.4, y: 48.3 },
        { x: 21.4, y: 50.8 },
        { x: 19.8, y: 54.5 },
        { x: 17.5, y: 56.3 },
      ],
    },
    s8: { map: "kraul", x: 7.6, y: 67.7, via: [{ x: 10.5, y: 56.6 }, { x: 7, y: 57.8 }, { x: 6.2, y: 60.5 }, { x: 5.9, y: 63.5 }] },
    s9: {
      map: "kraul",
      x: 11,
      y: 30.3,
      via: [
        { x: 5.9, y: 63.5 },
        { x: 6.2, y: 60.5 },
        { x: 7, y: 57.8 },
        { x: 7.8, y: 52 },
        { x: 8, y: 45 },
        { x: 9.7, y: 41.6 },
        { x: 10.6, y: 39.2 },
        { x: 11.9, y: 36.8 },
        { x: 12, y: 33.3 },
      ],
    },
    s10: {
      map: "kraul",
      x: 26.4,
      y: 32.4,
      via: [
        { x: 5.9, y: 63.5 },
        { x: 6.2, y: 60.5 },
        { x: 7, y: 57.8 },
        { x: 10.5, y: 56.6 },
        { x: 14.5, y: 57.2 },
        { x: 17.5, y: 56.3 },
        { x: 19.8, y: 54.5 },
        { x: 21.4, y: 50.8 },
        { x: 23.4, y: 48.3 },
        { x: 26.5, y: 48.6 },
        { x: 30.3, y: 49 },
        { x: 34, y: 50.4 },
        { x: 35.3, y: 48 },
        { x: 34.6, y: 44.4 },
        { x: 31.5, y: 43.6 },
        { x: 28.8, y: 43 },
        { x: 28, y: 38.5 },
        { x: 27.6, y: 35.3 },
      ],
    },
    // Willix waits in his tent at the other end of Charlga's camp; the escort itself follows him out.
    s11: { map: "kraul", x: 36.3, y: 31.6 },
  },
};

export default maps;
