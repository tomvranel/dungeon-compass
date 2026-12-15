import type { DungeonMaps } from "@/lib/visuals";

// Blizzard's in-game maps of Maraudon (two floors), served by Wowhead's Cataclysm Classic copies. The outer caves
// (the fork, the crystal paths, the Scepter room) are part of Desolace and on neither map. The upper floor holds
// both wings, so it appears twice: as "Foulspore Cavern" for the orange wing and as "The Wicked Grotto" for the
// purple wing. The route leaves by the orange portal and comes back in by the purple one, which no line can show
// across one picture. Positions come from recorded spawn points of the original instance (Wrath-era database,
// same map bounds), checked against the maps: the bosses at their spawns (Rotgrip in the water just south of his
// patrol, by the map's skull), Celebras the Redeemed's ritual at the scepter-making spot, the top of Poison Falls
// at Meshlok's spawns. The lake landing below the falls was placed from the guide text. Lines follow the Spirit
// of Veng's patrol and trash spawn points.
const credit = { by: "Blizzard Entertainment, via Wowhead", url: "https://www.wowhead.com/cata/zone=2100" };
const front = { src: "/visuals/maraudon/map-front-half.webp", width: 1024, height: 683, credit };

const maps: DungeonMaps = {
  maps: [
    { id: "orange", label: "Foulspore Cavern", ...front },
    { id: "purple", label: "The Wicked Grotto", ...front },
    { id: "falls", label: "Earth Song Falls", src: "/visuals/maraudon/map-earth-song-falls.webp", width: 1024, height: 683, credit },
  ],
  // The orange portal.
  portal: { map: "orange", x: 62.1, y: 28.2 },
  pins: {
    // West along the tunnels, then north up into the Noxious Hollow.
    s3: {
      map: "orange",
      x: 34.8,
      y: 10.7,
      via: [
        { x: 60.8, y: 25.5 }, { x: 58.5, y: 22.7 }, { x: 54.5, y: 23.6 }, { x: 51, y: 24.5 }, { x: 50.8, y: 27 },
        { x: 48.8, y: 30.2 }, { x: 46.6, y: 28 }, { x: 46.4, y: 23 }, { x: 45.3, y: 20 }, { x: 42.5, y: 20 },
        { x: 40, y: 21 }, { x: 38.5, y: 17 }, { x: 36.5, y: 13.5 },
      ],
    },
    // Back out of the hollow and down the long tunnel through Foulspore Cavern.
    s4: {
      map: "orange",
      x: 16.2,
      y: 34,
      via: [
        { x: 36.5, y: 13.5 }, { x: 38.5, y: 17 }, { x: 40, y: 21.5 }, { x: 38.5, y: 24.5 }, { x: 36.8, y: 28 },
        { x: 35, y: 32 }, { x: 33.8, y: 35.5 }, { x: 33, y: 38.8 }, { x: 30.5, y: 40 }, { x: 28.5, y: 38.5 },
        { x: 25.5, y: 36.8 }, { x: 22, y: 37 }, { x: 19.5, y: 35.5 },
      ],
    },
    // The purple path ends at the purple portal.
    s5: { map: "purple", x: 76.8, y: 64.9 },
    // Out of the portal alcove and round the south side of the Wicked Grotto, through the satyr passage and down
    // the tunnel past the pools, then west under the Vyletongue Seat and up the steps to his alcove.
    s6: {
      map: "purple",
      x: 37.7,
      y: 69.4,
      via: [
        { x: 75.2, y: 63.2 }, { x: 72.8, y: 64.5 }, { x: 70.8, y: 66.5 }, { x: 70.2, y: 69.5 }, { x: 67.5, y: 71.6 },
        { x: 64.5, y: 71.3 }, { x: 62.8, y: 68.8 }, { x: 62.6, y: 66 }, { x: 61, y: 64.5 }, { x: 58.6, y: 63.3 },
        { x: 57, y: 62 }, { x: 54.5, y: 61.3 },
        { x: 51.5, y: 62.2 }, { x: 49.4, y: 63.6 }, { x: 49.2, y: 67 }, { x: 49.7, y: 70.5 }, { x: 49.4, y: 74.5 },
        { x: 48.8, y: 79 }, { x: 48.7, y: 83.5 }, { x: 47, y: 85.6 }, { x: 43, y: 86.2 }, { x: 40.5, y: 86.2 },
        { x: 38.6, y: 85.5 }, { x: 36.7, y: 82.5 }, { x: 36.9, y: 78 }, { x: 37.7, y: 75 },
      ],
    },
    // Back down into the pool room, out of its south-west corner and up the ledge beside the falls; Meshlok walks
    // the head of the falls.
    s7: {
      map: "purple",
      x: 23.8,
      y: 70.5,
      via: [
        { x: 37.7, y: 75 }, { x: 36.9, y: 78 }, { x: 36.7, y: 82.5 }, { x: 34.3, y: 85.2 }, { x: 32, y: 87.2 },
        { x: 30.8, y: 89 }, { x: 29.3, y: 89.3 }, { x: 27.6, y: 88.6 }, { x: 26.4, y: 86 }, { x: 26.3, y: 81.5 },
        { x: 25.7, y: 78 }, { x: 25.3, y: 75.5 }, { x: 25.8, y: 72.8 },
      ],
    },
    s8: { map: "falls", x: 24.5, y: 14.4, via: [{ x: 27, y: 6.5 }, { x: 26, y: 10 }] },
    // Celebras the Redeemed's ritual, at the lip of the falls.
    s9: { map: "falls", x: 24.7, y: 21.3 },
    // Down the channel below the ritual spot and over the falls into the lake.
    s10: { map: "falls", x: 28.5, y: 40.3, via: [{ x: 26.3, y: 24 }, { x: 27.5, y: 28.5 }, { x: 28.3, y: 33 }, { x: 28.6, y: 37.8 }] },
    // Across the lake to its south-east shore, then up round the rock to Landslide's ledge.
    s11: {
      map: "falls",
      x: 40.6,
      y: 48.2,
      via: [
        { x: 32.5, y: 42.5 }, { x: 35.3, y: 47.8 }, { x: 34.2, y: 52.5 }, { x: 33.8, y: 55.6 }, { x: 35.5, y: 58.3 },
        { x: 36.2, y: 55.8 }, { x: 37.6, y: 54 }, { x: 39.5, y: 53.8 }, { x: 39.9, y: 51.8 },
      ],
    },
    s12: {
      map: "falls",
      x: 48.4,
      y: 68.6,
      via: [
        { x: 32.5, y: 42.5 }, { x: 35.3, y: 47.8 }, { x: 34.2, y: 52.5 }, { x: 33.8, y: 55.6 }, { x: 35.5, y: 58.3 },
        { x: 37.5, y: 62.8 }, { x: 41, y: 64.5 }, { x: 44.5, y: 63.8 }, { x: 46.5, y: 65.5 },
      ],
    },
    // Down the winding path into Zaetar's Grave and across to the Princess's platform.
    s13: {
      map: "falls",
      x: 25.5,
      y: 78.3,
      via: [
        { x: 32.5, y: 42.5 }, { x: 35.3, y: 47.8 }, { x: 34.2, y: 52.5 }, { x: 33.8, y: 55.6 }, { x: 35.5, y: 58.3 },
        { x: 37.5, y: 62.8 }, { x: 40.5, y: 66 }, { x: 40.6, y: 70.5 }, { x: 40.6, y: 74.5 }, { x: 38, y: 77.6 },
        { x: 33, y: 78.3 }, { x: 29.5, y: 78.3 },
      ],
    },
    // Into the water below the platform.
    s14: { map: "falls", x: 39.5, y: 82, via: [{ x: 28.5, y: 81.5 }, { x: 33, y: 83 }] },
  },
  links: [
    {
      map: "orange",
      to: "purple",
      x: 62.1,
      y: 23.5,
      label: "On to The Wicked Grotto",
      via: [
        { x: 19.5, y: 35.5 }, { x: 22, y: 37 }, { x: 25.5, y: 36.8 }, { x: 28.5, y: 38.5 }, { x: 30.5, y: 40 },
        { x: 33, y: 38.8 }, { x: 33.8, y: 35.5 }, { x: 35, y: 32 }, { x: 36.8, y: 28 }, { x: 38.5, y: 24.5 },
        { x: 40, y: 21.5 }, { x: 42.5, y: 20 }, { x: 45.3, y: 20 }, { x: 46.4, y: 23 }, { x: 46.6, y: 28 },
        { x: 48.8, y: 30.2 }, { x: 50.8, y: 27 }, { x: 51, y: 24.5 }, { x: 54.5, y: 23.6 }, { x: 58.5, y: 22.7 },
      ],
    },
    { map: "purple", to: "orange", x: 77.1, y: 71.5, label: "Back to Foulspore Cavern" },
    {
      map: "purple",
      to: "falls",
      x: 25.5,
      y: 91.5,
      label: "On to Earth Song Falls",
      // Down the falls, the way Classic groups jump.
      via: [{ x: 23.8, y: 74.5 }, { x: 24.1, y: 78.5 }, { x: 24.3, y: 82.5 }, { x: 24.1, y: 86 }, { x: 24.6, y: 89.5 }],
    },
    { map: "falls", to: "purple", x: 26.5, y: 3.5, label: "Back to The Wicked Grotto" },
  ],
  pois: [
    { map: "orange", x: 76.8, y: 65.7, label: "Purple portal" },
    { map: "purple", x: 62.1, y: 28.2, label: "Orange portal" },
  ],
};

export default maps;
