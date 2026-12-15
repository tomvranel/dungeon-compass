import type { DungeonMaps } from "@/lib/visuals";

// Blizzard's in-game maps of the instance (four floors, Cataclysm Classic copies of the original layout), served
// by Wowhead. Bosses, Blastmaster Emi Shortfuse, Punchograph D, the Workshop Door, the elevator and Thermaplugg's
// Safe sit at their recorded spawn points (Wrath-era database, same map bounds); Electrocutioner, Crowd Pummeler and
// Thermaplugg land on Blizzard's own skull markers. Punchograph B and the Sparklematic are recorded on floor 1 but
// stand in the Dormitory and Clean Zone drawn on floor 2, so they were carried across by lining up the Hall of Gears
// on both floors. Kernobee's little room is drawn on floor 1 off the Dormitory's south wall; his pin marks the way in.
// Floor changes (the way down inside the Hall, the Launch Bay stairs, the labs elevator) and the lines were placed
// from the drawn maps and a few trash spawns.
const credit = { by: "Blizzard Entertainment, via Wowhead", url: "https://www.wowhead.com/cata/zone=721" };

const maps: DungeonMaps = {
  maps: [
    { id: "hall-of-gears", label: "The Hall of Gears", src: "/visuals/gnomeregan/map-hall-of-gears.webp", width: 1024, height: 683, credit },
    { id: "launch-bay", label: "Launch Bay", src: "/visuals/gnomeregan/map-launch-bay.webp", width: 1024, height: 683, credit },
    { id: "engineering-labs", label: "Engineering Labs", src: "/visuals/gnomeregan/map-engineering-labs.webp", width: 1024, height: 683, credit },
    { id: "tinkers-court", label: "Tinkers' Court", src: "/visuals/gnomeregan/map-tinkers-court.webp", width: 1024, height: 683, credit },
  ],
  portal: { map: "hall-of-gears", x: 64.2, y: 27.5 },
  pins: {
    // Emi's side passage: down the entrance tunnel, along the east walkway, out to the trogg caves.
    s3: {
      map: "hall-of-gears",
      x: 78.5,
      y: 66.1,
      via: [
        { x: 62.5, y: 31.5 }, { x: 60, y: 35.5 }, { x: 57.5, y: 39 }, { x: 58.9, y: 45 }, { x: 58.9, y: 54 },
        { x: 58.6, y: 57.8 }, { x: 57.8, y: 61 }, { x: 59.9, y: 66 }, { x: 61.6, y: 69.2 }, { x: 63.8, y: 70.8 }, { x: 66, y: 70.9 },
        { x: 71, y: 70.3 }, { x: 74.5, y: 69.5 },
      ],
    },
    s4: { map: "launch-bay", x: 83.6, y: 52.7, via: [{ x: 72.5, y: 50.5 }] },
    s5: { map: "launch-bay", x: 73.3, y: 69, via: [{ x: 79, y: 57.5 }, { x: 76, y: 61 }, { x: 76, y: 65.5 }] },
    // Kernobee lies in a small room off the Dormitory's south wall (drawn on floor 1); the pin marks the way in.
    s6: { map: "launch-bay", x: 78.5, y: 80, via: [{ x: 76.5, y: 75.5 }] },
    s7: {
      map: "launch-bay",
      x: 24.6,
      y: 68.4,
      via: [
        { x: 76, y: 65.5 }, { x: 76, y: 61 }, { x: 72, y: 52 }, { x: 66, y: 46 }, { x: 60, y: 45 }, { x: 55.5, y: 46.5 },
        { x: 53.8, y: 51 }, { x: 53.6, y: 60 }, { x: 51.8, y: 65.3 }, { x: 47, y: 67.3 }, { x: 41.5, y: 67.5 }, { x: 36.4, y: 67.5 },
        { x: 35.5, y: 61 }, { x: 32.8, y: 55.1 }, { x: 28.9, y: 51.1 }, { x: 24.2, y: 49.7 }, { x: 19.5, y: 51.1 }, { x: 15.6, y: 55.1 },
        { x: 12.9, y: 61 }, { x: 12.5, y: 65.5 }, { x: 17, y: 66 }, { x: 21, y: 67 },
      ],
    },
    s8: {
      map: "engineering-labs",
      x: 43.8,
      y: 86.5,
      via: [
        { x: 40.8, y: 47 }, { x: 39, y: 49.5 }, { x: 35.5, y: 53 }, { x: 33.5, y: 55.5 }, { x: 35.5, y: 59 }, { x: 37.5, y: 63 },
        { x: 37.2, y: 66.5 }, { x: 36.9, y: 70 }, { x: 36.6, y: 76 }, { x: 36, y: 80 }, { x: 35.8, y: 84 }, { x: 36.4, y: 86.6 },
        { x: 38, y: 87.2 }, { x: 40.3, y: 87.6 },
      ],
    },
    s9: {
      map: "tinkers-court",
      x: 36.5,
      y: 66,
      via: [
        { x: 70.5, y: 86.5 }, { x: 66.5, y: 90.3 }, { x: 62.8, y: 89 }, { x: 60.2, y: 86 }, { x: 58.1, y: 82.2 }, { x: 55.6, y: 79.8 },
        { x: 53.1, y: 80.5 }, { x: 50.6, y: 81.4 }, { x: 49.1, y: 79.4 }, { x: 46.9, y: 76.1 }, { x: 45, y: 73 }, { x: 43.4, y: 70.9 },
        { x: 40, y: 68.5 },
      ],
    },
    s10: {
      map: "tinkers-court",
      x: 31.3,
      y: 30,
      via: [{ x: 31, y: 65.5 }, { x: 28.5, y: 61 }, { x: 28, y: 53 }, { x: 28.5, y: 47 }, { x: 28.9, y: 44.5 }],
    },
  },
  links: [
    {
      map: "hall-of-gears",
      to: "launch-bay",
      x: 40.8,
      y: 45.5,
      label: "On to Launch Bay",
      via: [{ x: 62.5, y: 31.5 }, { x: 60, y: 35.5 }, { x: 57.5, y: 39 }, { x: 54, y: 36.8 }, { x: 47, y: 36.8 }, { x: 43.5, y: 39.8 }],
    },
    { map: "launch-bay", to: "hall-of-gears", x: 66.6, y: 42, label: "Back to the Hall of Gears", via: [{ x: 76.5, y: 75.5 }, { x: 74, y: 72 }] },
    {
      map: "launch-bay",
      to: "engineering-labs",
      x: 42.8,
      y: 81.2,
      label: "On to Engineering Labs",
      via: [
        { x: 21, y: 67 }, { x: 17, y: 66 }, { x: 12.5, y: 65.5 }, { x: 12.9, y: 75 }, { x: 15.6, y: 80.9 }, { x: 19.5, y: 84.9 },
        { x: 24.2, y: 86.3 }, { x: 28.9, y: 84.9 }, { x: 33.5, y: 85 }, { x: 34.5, y: 89 }, { x: 36.5, y: 89 }, { x: 39.5, y: 85 },
      ],
    },
    { map: "engineering-labs", to: "launch-bay", x: 45.3, y: 42.8, label: "Back to Launch Bay" },
    {
      map: "engineering-labs",
      to: "tinkers-court",
      x: 48.1,
      y: 72.3,
      label: "On to Tinkers' Court",
      via: [
        { x: 45.3, y: 88.6 }, { x: 48, y: 89.2 }, { x: 50.3, y: 89 }, { x: 51.2, y: 86.5 }, { x: 51.5, y: 83 }, { x: 51.7, y: 79 },
        { x: 52.4, y: 75 }, { x: 52.4, y: 69 },
      ],
    },
    { map: "tinkers-court", to: "engineering-labs", x: 71.3, y: 77.5, label: "Back to Engineering Labs" },
  ],
  pois: [
    { map: "launch-bay", x: 66, y: 63.6, label: "Sparklematic" },
    { map: "engineering-labs", x: 55.4, y: 64, label: "Back door" },
    { map: "tinkers-court", x: 63.8, y: 85.8, label: "Punchograph D" },
    { map: "tinkers-court", x: 35.4, y: 17.7, label: "Safe" },
  ],
};

export default maps;
