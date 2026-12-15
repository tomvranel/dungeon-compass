import type { DungeonMaps } from "@/lib/visuals";

// Blizzard's in-game maps of the Warpwood Quarter (Cataclysm Classic copies served by Wowhead, zone 2557 floors 5
// and 6), which still show the original layout. The files live in public/visuals/dire-maul, shared by the three wings.
// Positions: Lethtendris, Hydrospawn, Zevrim Thornhoof, Alzzin, the Conservatory Door and Pusillin's imps (which
// mark his platform) are recorded spawn points (Wrath-era database, same map bounds). Two points were moved from
// the database's floor onto the drawing that shows them: Pusillin's start (filed under the lower floor, he stands
// beside the entrance on the upper walkway) and Old Ironbark (filed under the upper floor, he stands down in the
// Conservatory). The chase follows the guide's counterclockwise lap of the upper walkway.
const credit = { by: "Blizzard Entertainment, via Wowhead", url: "https://www.wowhead.com/cata/zone=2557" };

const maps: DungeonMaps = {
  maps: [
    { id: "warpwood", label: "Warpwood Quarter", src: "/visuals/dire-maul/map-warpwood-quarter.webp", width: 1024, height: 683, credit },
    { id: "shrine", label: "The Shrine of Eldretharr", src: "/visuals/dire-maul/map-shrine-of-eldretharr.webp", width: 1024, height: 683, credit },
  ],
  // The courtyard portal, on the west side of the upper walkway around the Conservatory.
  portal: { map: "warpwood", x: 6.9, y: 38.7 },
  pins: {
    // Pusillin waits just north of the entrance.
    s2: { map: "warpwood", x: 12.3, y: 30.5, via: [{ x: 11.2, y: 38.4 }, { x: 12.3, y: 35 }] },
    // A counterclockwise lap of the walkway, then east down The Hidden Reach to his platform.
    s3: {
      map: "warpwood",
      x: 74.3,
      y: 44.8,
      via: [
        { x: 12.3, y: 45 }, { x: 12.3, y: 60 }, { x: 12.3, y: 72 }, { x: 13.5, y: 77 }, { x: 22, y: 77.2 },
        { x: 29.5, y: 76.5 }, { x: 31.8, y: 72 }, { x: 31.8, y: 55 }, { x: 31.8, y: 38 }, { x: 32, y: 29.5 },
        { x: 34.5, y: 25.6 }, { x: 45, y: 25.6 }, { x: 54.5, y: 25.6 }, { x: 56.8, y: 27.5 }, { x: 58, y: 31 },
        { x: 59.2, y: 34.6 }, { x: 61.5, y: 36.8 }, { x: 68, y: 38 }, { x: 72, y: 40.5 },
      ],
    },
    // Back up The Hidden Reach, into the side room, round the platform and up its ramp.
    s4: {
      map: "warpwood",
      x: 44,
      y: 48,
      via: [
        { x: 72, y: 40.5 }, { x: 68, y: 38 }, { x: 61.5, y: 36.8 }, { x: 59.2, y: 34.6 }, { x: 58, y: 31 },
        { x: 56.8, y: 27.5 }, { x: 54.5, y: 25.6 }, { x: 45.5, y: 25.6 }, { x: 43.7, y: 29 }, { x: 40.5, y: 33 },
        { x: 38.3, y: 38 }, { x: 38.3, y: 62 }, { x: 40.5, y: 67.5 }, { x: 43.9, y: 67.5 }, { x: 43.9, y: 57 },
      ],
    },
    // Down the spiral to the pool room.
    s5: {
      map: "shrine",
      x: 53.4,
      y: 71.2,
      via: [{ x: 64.8, y: 92 }, { x: 61, y: 94 }, { x: 57.5, y: 92.5 }, { x: 55, y: 90.3 }, { x: 53.1, y: 88.8 }, { x: 52.6, y: 84 }, { x: 52.4, y: 77 }],
    },
    // Out the north door and round the hook-shaped walk onto the altar platform.
    s6: {
      map: "shrine",
      x: 57.8,
      y: 73.8,
      via: [
        { x: 52.2, y: 66 }, { x: 53, y: 59.5 }, { x: 55.4, y: 56.5 }, { x: 56, y: 54.3 }, { x: 58, y: 53.6 },
        { x: 60.2, y: 51.6 }, { x: 62, y: 52.8 }, { x: 62.6, y: 56 }, { x: 62.6, y: 67 }, { x: 61.8, y: 70.3 }, { x: 60.3, y: 70.6 },
      ],
    },
    // Jump off the platform's south-west corner, then through the south-west door into the Conservatory.
    s7: {
      map: "shrine",
      x: 43,
      y: 76,
      via: [{ x: 55.3, y: 77.3 }, { x: 53.3, y: 80 }, { x: 53, y: 86 }, { x: 53.1, y: 88.8 }, { x: 51.5, y: 90.5 }, { x: 48.5, y: 90.3 }, { x: 46, y: 86.5 }],
    },
    // Through the broken door: the ramp down to the shrine.
    s8: { map: "shrine", x: 41.3, y: 38, via: [{ x: 43.3, y: 66 }, { x: 42.8, y: 56 }, { x: 40.6, y: 50 }, { x: 41.3, y: 46 }] },
    // Into the shrine and round to the opening in the low wall around Alzzin's dais.
    s9: {
      map: "shrine",
      x: 57.4,
      y: 28,
      via: [
        { x: 41.3, y: 32 }, { x: 42.8, y: 30.3 }, { x: 45.5, y: 30.3 }, { x: 48, y: 28 }, { x: 49.8, y: 23 }, { x: 54.5, y: 16.8 },
        { x: 60.5, y: 15.8 }, { x: 66, y: 18.5 }, { x: 69.2, y: 23.5 }, { x: 69.3, y: 28.6 }, { x: 65.3, y: 28.6 },
      ],
    },
    s10: { map: "shrine", x: 57.4, y: 28 },
    // The tunnel from the shrine's west door ends at a portal out to central Dire Maul.
    s11: {
      map: "shrine",
      x: 27.9,
      y: 55.1,
      via: [
        { x: 65.3, y: 29.3 }, { x: 69.3, y: 30.5 }, { x: 68.5, y: 35.5 }, { x: 64.5, y: 39.5 }, { x: 58.5, y: 41.5 },
        { x: 52.5, y: 39.5 }, { x: 49, y: 34 }, { x: 47.6, y: 27.5 }, { x: 45.5, y: 25.6 }, { x: 40.2, y: 26.6 },
        { x: 38.5, y: 29.4 }, { x: 37.3, y: 33.6 }, { x: 36, y: 37.6 }, { x: 33.3, y: 41.7 }, { x: 29.4, y: 43.9 },
        { x: 26.8, y: 45.8 }, { x: 26, y: 48.5 }, { x: 27.6, y: 50.6 }, { x: 28.1, y: 52.8 },
      ],
    },
  },
  links: [
    {
      map: "warpwood",
      to: "shrine",
      x: 49.3,
      y: 63.1,
      label: "On to the Shrine of Eldretharr",
      via: [
        { x: 72, y: 40.5 }, { x: 68, y: 38 }, { x: 61.5, y: 36.8 }, { x: 59.2, y: 34.6 }, { x: 58, y: 31 },
        { x: 56.8, y: 27.5 }, { x: 54.5, y: 25.6 }, { x: 45.5, y: 25.6 }, { x: 43.7, y: 29 }, { x: 40.5, y: 33 },
        { x: 38.3, y: 38 }, { x: 38.3, y: 62 }, { x: 40.5, y: 67.5 }, { x: 44, y: 67.5 }, { x: 46.5, y: 64 },
      ],
    },
    { map: "shrine", to: "warpwood", x: 65.2, y: 88, label: "Back to the Warpwood Quarter" },
  ],
  pois: [
    { map: "warpwood", x: 95.6, y: 50.6, label: "Back door" },
    { map: "shrine", x: 40.1, y: 49, label: "Conservatory Door" },
  ],
};

export default maps;
