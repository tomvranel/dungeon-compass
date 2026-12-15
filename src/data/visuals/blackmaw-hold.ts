import type { DungeonMaps } from "@/lib/visuals";

// Santiago Reyes's parchment maps of Blackmaw Hold (Atlas de Azeroth: Forever), the full-size originals from his
// own site: the open grove, the Festering Grotto cave, and the four levels of the Hold itself. A new Forever
// dungeon, so there's no Blizzard map and no database positions. Pins were placed from the guide text and from the
// paths, rooms and landmarks Reyes drew (the bridge, the two grotto mouths, the hollow-trunk bridge, the pond, the
// S-shaped ramp, the hole over Varrox's pool). His maps don't mark how the levels of the Hold connect, so those
// links follow the guide's directions and are a best guess. Positions are approximate.
const credit = {
  by: "Santiago Reyes (Atlas de Azeroth: Forever), via sreyesmaps.com",
  url: "https://sreyesmaps.com/mapas/bastion-faucenegra",
};

// Level 1, from the Hold's entrance (the fallen-tree platform) left along the winding tunnel, over the
// hollow-trunk bridge, round the loop and down the side passage to the clearing.
const toClearing = [
  { x: 52.2, y: 36 },
  { x: 51.5, y: 39 },
  { x: 50, y: 41 },
  { x: 48.1, y: 43 },
  { x: 46.1, y: 45 },
  { x: 42.7, y: 48 },
  { x: 40.2, y: 50 },
  { x: 36, y: 51.7 },
  { x: 34, y: 51.9 },
  { x: 32, y: 52 },
  { x: 30, y: 51 },
  { x: 28.4, y: 50.2 },
  { x: 27.4, y: 49.9 },
  { x: 22.3, y: 53.3 },
  { x: 20.3, y: 56 },
  { x: 18.4, y: 58.6 },
  { x: 16, y: 57.8 },
  { x: 14, y: 57.6 },
  { x: 12, y: 59.1 },
  { x: 10.5, y: 60.6 },
  { x: 11, y: 63 },
  { x: 12.2, y: 66.2 },
  { x: 14.7, y: 70 },
  { x: 15.8, y: 74 },
  { x: 16.4, y: 77.5 },
  { x: 16.8, y: 80.5 },
  { x: 17.4, y: 82.8 },
];

const maps: DungeonMaps = {
  maps: [
    { id: "grove", label: "Blackmaw Grove", src: "/visuals/blackmaw-hold/map-grove.webp", width: 1400, height: 933, credit },
    { id: "grotto", label: "Festering Grotto", src: "/visuals/blackmaw-hold/map-grotto.webp", width: 1400, height: 933, credit },
    {
      id: "fallen-grove",
      label: "Depths of the Fallen Grove",
      src: "/visuals/blackmaw-hold/map-fallen-grove.webp",
      width: 1400,
      height: 933,
      credit,
    },
    { id: "elders", label: "Depths of the Elders", src: "/visuals/blackmaw-hold/map-elders.webp", width: 1400, height: 933, credit },
    { id: "burrow", label: "Depths of the Burrow", src: "/visuals/blackmaw-hold/map-burrow.webp", width: 1400, height: 933, credit },
    {
      id: "forbidden-magic",
      label: "Depths of Forbidden Magic",
      src: "/visuals/blackmaw-hold/map-forbidden-magic.webp",
      width: 1400,
      height: 933,
      credit,
    },
  ],
  // The swirl in the grove's south-west corner, at the end of the long furbolg tunnel.
  portal: { map: "grove", x: 18, y: 73.8 },
  pins: {
    // Impaan on top of the peak east of the entrance.
    s2: {
      map: "grove",
      x: 38.6,
      y: 72.8,
      via: [
        { x: 22, y: 72.3 },
        { x: 26.5, y: 70.5 },
        { x: 30.5, y: 69 },
        { x: 34.5, y: 70.2 },
      ],
    },
    // In through the grotto's west mouth; Withermaw patrols the big middle cave.
    s3: {
      map: "grotto",
      x: 66,
      y: 45.5,
      link: "west",
      via: [
        { x: 62.5, y: 76 },
        { x: 67, y: 72 },
        { x: 68.6, y: 66 },
        { x: 68, y: 60 },
        { x: 65.3, y: 56 },
        { x: 64, y: 52 },
      ],
    },
    // Out of the east mouth and down the trail (Reyes's dotted line) under the bridge into the thicket.
    s4: {
      map: "grove",
      x: 65,
      y: 74,
      link: "east",
      via: [
        { x: 67.8, y: 36.5 },
        { x: 65.8, y: 39.5 },
        { x: 63.6, y: 44 },
        { x: 62.8, y: 48.5 },
        { x: 62.8, y: 53 },
        { x: 63, y: 58.5 },
        { x: 64, y: 64 },
        { x: 64.6, y: 69 },
      ],
    },
    // Level 1: the fallen-tree platform at the Hold's entrance.
    s5: { map: "fallen-grove", x: 52.3, y: 31 },
    // The clearing at the foot of the side passage, by the dead tree and two of the three totems.
    s6: { map: "fallen-grove", x: 18.8, y: 86.3, via: toClearing },
    // Level 2: up from the room by the west door into the green-lit chamber.
    s7: {
      map: "elders",
      x: 45,
      y: 37.5,
      via: [
        { x: 36.8, y: 59.8 },
        { x: 38.4, y: 55.5 },
        { x: 40.2, y: 50.5 },
        { x: 41.2, y: 46.3 },
      ],
    },
    // Out of the far side, east, then north up beside the pond.
    s8: {
      map: "elders",
      x: 60.8,
      y: 22.5,
      via: [
        { x: 49.8, y: 32 },
        { x: 55, y: 31.8 },
        { x: 59.3, y: 32.2 },
        { x: 60, y: 27.5 },
      ],
    },
    // Level 3: down the S-shaped ramp to where the arena opens on the right.
    s9: {
      map: "burrow",
      x: 58.2,
      y: 59.5,
      via: [
        { x: 40, y: 24.5 },
        { x: 38.5, y: 28.5 },
        { x: 38.6, y: 33 },
        { x: 39.3, y: 37 },
        { x: 40.6, y: 40.5 },
        { x: 43, y: 44 },
        { x: 46.5, y: 48 },
        { x: 51, y: 52 },
        { x: 55.5, y: 55.6 },
      ],
    },
    // The red arena inside the ramp's bend; the ledge jump from the Hold's entrance lands here too.
    s10: { map: "burrow", x: 52.5, y: 62.5 },
    // Level 4: Varrox on the rune circle between the pool and the raid entrance.
    s11: {
      map: "forbidden-magic",
      x: 64.5,
      y: 60,
      via: [
        { x: 50.5, y: 49 },
        { x: 55.5, y: 52 },
        { x: 59.5, y: 55.5 },
      ],
    },
  },
  links: [
    // The main path north-east from the portal to the grotto's west mouth.
    {
      map: "grove",
      to: "grotto",
      id: "west",
      // Top of the west mouth's rubble, and the east button at the foot of its rubble, so the two buttons don't touch.
      x: 50,
      y: 30,
      label: "On to Festering Grotto",
      via: [
        { x: 21, y: 72.5 },
        { x: 20.8, y: 66.5 },
        { x: 21, y: 60.5 },
        { x: 24.5, y: 56.5 },
        { x: 29.5, y: 54.5 },
        { x: 34.5, y: 53 },
        { x: 39, y: 50.8 },
        { x: 43, y: 46.5 },
        { x: 46, y: 42 },
        { x: 47.8, y: 37.5 },
      ],
    },
    { map: "grotto", to: "grove", id: "west", x: 57.8, y: 78.3, label: "Back to Blackmaw Grove" },
    { map: "grove", to: "grotto", id: "east", x: 70.8, y: 36.4, label: "On to Festering Grotto" },
    {
      map: "grotto",
      to: "grove",
      id: "east",
      x: 80.6,
      y: 66.8,
      label: "Back to Blackmaw Grove",
      via: [
        { x: 72, y: 45.2 },
        { x: 76, y: 48.5 },
        { x: 76.4, y: 53 },
        { x: 78.6, y: 57.5 },
        { x: 80.4, y: 62 },
      ],
    },
    // Back up the slope west of the thicket, across the hanging bridge, to the Hold's door.
    {
      map: "grove",
      to: "fallen-grove",
      x: 79,
      y: 51.5,
      label: "On to Depths of the Fallen Grove",
      via: [
        { x: 60.5, y: 76 },
        { x: 57, y: 72.3 },
        { x: 55.2, y: 65 },
        { x: 54.6, y: 58.8 },
        { x: 57.3, y: 54.9 },
        { x: 73.3, y: 54.9 },
        { x: 75.5, y: 54 },
      ],
    },
    { map: "fallen-grove", to: "grove", x: 47.5, y: 24, label: "Back to Blackmaw Grove" },
    // Through the clearing and east along its lower passage, wall on the right.
    {
      map: "fallen-grove",
      to: "elders",
      x: 33.5,
      y: 81.6,
      label: "On to Depths of the Elders",
      via: [
        ...toClearing,
        { x: 18.8, y: 86.3 },
        { x: 21, y: 87.1 },
        { x: 24.1, y: 87.6 },
        { x: 26.5, y: 86.7 },
        { x: 28.4, y: 85.3 },
        { x: 30.9, y: 83.9 },
      ],
    },
    { map: "elders", to: "fallen-grove", x: 34.5, y: 61, label: "Back to Depths of the Fallen Grove" },
    // On north round the pond and down the winding branch east of it.
    {
      map: "elders",
      to: "burrow",
      x: 84.6,
      y: 32.8,
      label: "On to Depths of the Burrow",
      via: [
        { x: 61.5, y: 18.3 },
        { x: 63.5, y: 15.5 },
        { x: 66.3, y: 16.4 },
        { x: 68.6, y: 20.5 },
        { x: 70.3, y: 25.8 },
        { x: 72.6, y: 29.4 },
        { x: 75.8, y: 28 },
        { x: 77.8, y: 26 },
        { x: 80.5, y: 25.2 },
        { x: 83, y: 26.2 },
        { x: 83.4, y: 29.3 },
      ],
    },
    { map: "burrow", to: "elders", x: 40.5, y: 21.5, label: "Back to Depths of the Elders" },
    // The sparkling hole south of the arena.
    {
      map: "burrow",
      to: "forbidden-magic",
      x: 55.5,
      y: 79.5,
      label: "On to Depths of Forbidden Magic",
      via: [
        { x: 53.3, y: 68.5 },
        { x: 54.8, y: 74 },
      ],
    },
    // You splash down in the pool.
    { map: "forbidden-magic", to: "burrow", x: 40, y: 45.5, label: "Back to Depths of the Burrow" },
  ],
};

export default maps;
