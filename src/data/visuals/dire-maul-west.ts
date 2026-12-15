import type { DungeonMaps } from "@/lib/visuals";

// Blizzard's in-game maps of the Capital Gardens, the lower Court of the Highborne and the Prison of Immol'thar with
// the Athenaeum (Cataclysm Classic copies served by Wowhead, zone 2557 floors 2-4). The files live in
// public/visuals/dire-maul, shared by the three wings.
// Positions: Tendris, Illyanna, Immol'thar, pylons 1, 2, 4 and 5, the Shen'dralar Ancient,
// Lorekeeper Lydros, the Treasure of the Shen'dralar, the Prince's Chest and the doors behind Tendris and into the
// Athenaeum are recorded spawn points (Wrath-era database, same map bounds). Magister Kalendris uses the map's skull
// (his recorded point lies in a wall of this drawing), Prince Tortheldrin uses the skull too (2% from his spawn, which
// would sit on top of his chest) and pylon 3 was moved a little inside the room it stands in. The wandering Ancients
// are pinned at one of their recorded spawns on the garden walk. The links follow the north-west stairs between the
// two Court levels and the corridor behind Tendris that winds down to the prison.
const credit = { by: "Blizzard Entertainment, via Wowhead", url: "https://www.wowhead.com/cata/zone=2557" };

const maps: DungeonMaps = {
  maps: [
    { id: "gardens", label: "Capital Gardens", src: "/visuals/dire-maul/map-capital-gardens.webp", width: 1024, height: 683, credit },
    { id: "court", label: "Court of the Highborne", src: "/visuals/dire-maul/map-court-of-the-highborne.webp", width: 1024, height: 683, credit },
    { id: "prison", label: "Prison of Immol'thar", src: "/visuals/dire-maul/map-prison-of-immolthar.webp", width: 1024, height: 683, credit },
  ],
  // The northern of the two portals from the courtyard (they sit side by side and lead to the same place).
  portal: { map: "gardens", x: 93.6, y: 51 },
  pins: {
    // Round the entrance hall and down into the garden: the pylon stands in the middle of the lawn.
    s2: {
      map: "gardens",
      x: 70.6,
      y: 55.7,
      via: [{ x: 93.3, y: 46.2 }, { x: 89.6, y: 44.6 }, { x: 87.7, y: 48.5 }, { x: 87.7, y: 57.5 }, { x: 85.2, y: 61.3 }, { x: 80.5, y: 57 }],
    },
    s3: { map: "gardens", x: 60.4, y: 53.7, via: [{ x: 66, y: 56.9 }] },
    // Across the bridge and down the steps into Tendris's courtyard.
    s4: { map: "gardens", x: 33.4, y: 53.3, via: [{ x: 53.5, y: 53.3 }, { x: 46.8, y: 53.3 }, { x: 41.5, y: 53.3 }] },
    // Back up the steps, north along the bridge to the second pylon.
    s5: {
      map: "gardens",
      x: 40.9,
      y: 25.5,
      via: [{ x: 41.5, y: 53.3 }, { x: 47.2, y: 53.3 }, { x: 48.6, y: 50.5 }, { x: 48.6, y: 31 }, { x: 47, y: 27 }],
    },
    // Round the west side of the upper court to Illyanna's corner.
    s6: {
      map: "gardens",
      x: 23.6,
      y: 85.8,
      via: [
        { x: 35, y: 26.3 }, { x: 23.5, y: 26.3 }, { x: 19.6, y: 30 }, { x: 19.4, y: 45 }, { x: 19.6, y: 60 },
        { x: 20.5, y: 73 }, { x: 22.5, y: 80 },
      ],
    },
    // Down the north-west stairs, then along the west walk.
    s7: {
      map: "court",
      x: 33.6,
      y: 44.5,
      via: [{ x: 50.8, y: 13.2 }, { x: 51, y: 20.5 }, { x: 37, y: 21.5 }, { x: 33.6, y: 27 }],
    },
    // Down the corridor into the prison, past the pylon on the south-east side and round to the north-west one.
    s8: {
      map: "prison",
      x: 26.5,
      y: 35.9,
      via: [
        { x: 76.8, y: 39.8 }, { x: 75, y: 39.8 }, { x: 72, y: 40.2 }, { x: 70, y: 42.5 }, { x: 69.3, y: 46 },
        { x: 69.1, y: 53 }, { x: 67.5, y: 55.8 }, { x: 65.5, y: 57.6 }, { x: 61.5, y: 57.8 },
        { x: 56, y: 65 }, { x: 52.5, y: 73.5 }, { x: 48.4, y: 78.2 }, { x: 40, y: 82 }, { x: 31, y: 82 },
        { x: 22.5, y: 77.5 }, { x: 17.8, y: 68.5 }, { x: 16.2, y: 58 }, { x: 17.6, y: 48 }, { x: 20.5, y: 41 },
      ],
    },
    s9: { map: "prison", x: 35.2, y: 58.1, via: [{ x: 29, y: 42.2 }, { x: 31.5, y: 49 }] },
    // Out of the pit to the north-east, through the tunnel door into the Athenaeum.
    s10: {
      map: "prison",
      x: 62,
      y: 23.3,
      via: [
        { x: 40.5, y: 49 }, { x: 44.2, y: 46 }, { x: 50.5, y: 41 }, { x: 56.3, y: 39.3 }, { x: 57.3, y: 37.3 }, { x: 58.2, y: 35.2 }, { x: 59.2, y: 33.5 }, { x: 59.7, y: 31.2 },
        { x: 60.1, y: 29.2 }, { x: 61.5, y: 27.5 },
      ],
    },
    // Through the door behind Tendris, across the courtyard and up to the bridge.
    s11: { map: "gardens", x: 49.6, y: 53.2, via: [{ x: 33, y: 48 }, { x: 41.5, y: 53.3 }, { x: 46.5, y: 53.3 }] },
    // Down to the prison again and through to the chest under the Athenaeum's steps.
    s12: {
      map: "prison",
      x: 72.2,
      y: 26.6,
      via: [
        { x: 76.8, y: 39.8 }, { x: 75, y: 39.8 }, { x: 72, y: 40.2 }, { x: 70, y: 42.5 }, { x: 69.3, y: 46 },
        { x: 69.1, y: 53 }, { x: 67.5, y: 55.8 }, { x: 65.5, y: 57.6 }, { x: 61.5, y: 57.8 },
        { x: 57.5, y: 52 }, { x: 55.5, y: 45 }, { x: 56.3, y: 39.3 }, { x: 57.3, y: 37.3 }, { x: 58.2, y: 35.2 }, { x: 59.2, y: 33.5 }, { x: 59.7, y: 31.2 },
        { x: 60.1, y: 29.2 }, { x: 63, y: 27.6 }, { x: 68, y: 27.4 },
      ],
    },
    // The ritual is held where Immol'thar was chained.
    s13: {
      map: "prison",
      x: 35.2,
      y: 58.1,
      via: [
        { x: 68, y: 27.4 }, { x: 63, y: 27.6 }, { x: 60.1, y: 29.2 }, { x: 59.7, y: 31.2 }, { x: 59.2, y: 33.5 },
        { x: 58.2, y: 35.2 }, { x: 57.3, y: 37.3 }, { x: 56.3, y: 39.3 }, { x: 50.5, y: 41 }, { x: 44.2, y: 46 }, { x: 40.5, y: 49 },
      ],
    },
  },
  links: [
    {
      map: "gardens",
      to: "court",
      x: 22.6,
      y: 18.8,
      label: "On to the Court of the Highborne",
      via: [{ x: 35, y: 26.3 }, { x: 23.5, y: 26.3 }, { x: 19.8, y: 21.5 }],
    },
    { map: "court", to: "gardens", x: 40.2, y: 12.8, label: "Back to the Capital Gardens" },
    {
      map: "court",
      to: "prison",
      x: 56.5,
      y: 25.9,
      label: "On to the Prison of Immol'thar",
      via: [{ x: 33.6, y: 27 }, { x: 37, y: 21.5 }, { x: 53, y: 21.3 }, { x: 56.5, y: 22.5 }],
    },
    { map: "prison", to: "court", x: 77.8, y: 34.9, label: "Back to the Court of the Highborne" },
    {
      map: "gardens",
      to: "prison",
      x: 28.3,
      y: 42.7,
      label: "On to the Prison of Immol'thar",
      via: [{ x: 46.5, y: 53.3 }, { x: 41.5, y: 53.3 }, { x: 33, y: 48 }],
    },
    {
      map: "prison",
      to: "gardens",
      x: 77.8,
      y: 44.6,
      label: "Back to the Capital Gardens",
      via: [
        { x: 61.5, y: 27.5 }, { x: 60.1, y: 29.2 }, { x: 59.7, y: 31.2 }, { x: 59.2, y: 33.5 }, { x: 58.2, y: 35.2 },
        { x: 57.3, y: 37.3 }, { x: 56.3, y: 39.3 }, { x: 55.5, y: 45 }, { x: 57.5, y: 52 }, { x: 61.5, y: 57.8 },
        { x: 65.5, y: 57.6 }, { x: 67.5, y: 55.8 }, { x: 69.1, y: 53 }, { x: 69.3, y: 46 }, { x: 70, y: 42.5 },
        { x: 72, y: 40.2 }, { x: 75, y: 39.8 }, { x: 76.8, y: 39.8 },
      ],
    },
  ],
  pois: [
    // No Falrin marker: the database puts him by the Court stairs, but Warcraft Tavern's quest guide has him in the
    // library (the Athenaeum), as our guide does.
    { map: "court", x: 53.5, y: 80.4, label: "Pylon 3" },
    { map: "prison", x: 48.4, y: 78.2, label: "Pylon 5" },
    { map: "prison", x: 58.2, y: 26.8, label: "Prince's Chest" },
    { map: "prison", x: 73.6, y: 17.3, label: "Lydros" },
  ],
};

export default maps;
