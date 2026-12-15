import type { DungeonMaps } from "@/lib/visuals";

// Blizzard's in-game maps of Shadowfang Keep (the Cataclysm Classic copies, served by Wowhead); WoW: Forever shows the
// same maps under the same floor names. Boss, object and trash positions are recorded spawn points from a Wrath-era
// database. Its floors use these maps' frames, and spawns it files under another floor (Odo and his bats, Springvale's
// ghosts, the Fel Steeds) were moved across with the game's own map bounds (UiMapAssignment): Odo lands in the room above
// the cells on the Wall Walk, and the horses land in the stables off the courtyard, where Jordan's Hammer lies. Route
// lines were traced along corridors with trash spawn points. Placed from the guide text and the map outlines rather than
// recorded: the floor changes (the kitchen stairs, the curved stairs between Springvale's room and the gallery, the round
// stair tower, and the ramp up the tower, which climbs through the Upper Observatory) and the "stairs up" skip to
// Springvale, drawn back up the steps by the courtyard door, along the gallery and down the curved stairs.
const credit = { by: "Blizzard Entertainment, via Wowhead", url: "https://www.wowhead.com/cata/zone=209" };

const maps: DungeonMaps = {
  maps: [
    { id: "courtyard", label: "The Courtyard", src: "/visuals/shadowfang-keep/map-courtyard.webp", width: 1024, height: 683, credit },
    { id: "dining-hall", label: "Dining Hall", src: "/visuals/shadowfang-keep/map-dining-hall.webp", width: 1024, height: 683, credit },
    { id: "wall-walk", label: "The Wall Walk", src: "/visuals/shadowfang-keep/map-wall-walk.webp", width: 1024, height: 683, credit },
    { id: "lower-observatory", label: "Lower Observatory", src: "/visuals/shadowfang-keep/map-lower-observatory.webp", width: 1024, height: 683, credit },
    { id: "godfreys-chamber", label: "Arugal's Chamber", src: "/visuals/shadowfang-keep/map-godfreys-chamber.webp", width: 1024, height: 683, credit },
  ],
  portal: { map: "courtyard", x: 70.2, y: 60.8 },
  pins: {
    // The first worgen pack, through the doorway north of the portal.
    s2: { map: "courtyard", x: 71.8, y: 52.8, via: [{ x: 70.4, y: 57.4 }, { x: 70.9, y: 55.2 }] },
    // Back past the portal, west along the entry hall, down the ramp and round the cells to Rethilgore.
    s3: {
      map: "courtyard",
      x: 66.1,
      y: 71.1,
      via: [
        { x: 70.9, y: 55.2 }, { x: 70.4, y: 57.4 }, { x: 68.3, y: 58.7 }, { x: 64.5, y: 58.4 }, { x: 61.3, y: 58.2 }, { x: 59.8, y: 61 },
        { x: 60.9, y: 64.3 }, { x: 64.5, y: 66 }, { x: 68, y: 67.6 }, { x: 69.6, y: 69.7 }, { x: 69.3, y: 71.8 },
      ],
    },
    // Out of the cells, through the courtyard door and down the steps; Vincent lies by the wall on the right.
    s4: {
      map: "courtyard",
      x: 57.4,
      y: 57.2,
      via: [
        { x: 69.3, y: 71.8 }, { x: 69.6, y: 69.7 }, { x: 68, y: 67.6 }, { x: 64.5, y: 66 }, { x: 60.9, y: 64.3 }, { x: 58.4, y: 65.6 },
        { x: 55.3, y: 66.2 }, { x: 53.3, y: 64.8 }, { x: 51, y: 63.4 }, { x: 49.2, y: 62.2 }, { x: 50.5, y: 60.2 }, { x: 53.5, y: 58.6 },
      ],
    },
    // Optional: through the kitchen's little entrance room to Razorclaw.
    s5: { map: "dining-hall", x: 48, y: 29, via: [{ x: 56.2, y: 14.5 }, { x: 52.5, y: 20.5 }] },
    // Optional: along the kitchen's far side, between the two fireplaces and down the hall to Silverlaine's alcove.
    s6: {
      map: "dining-hall",
      x: 29.5,
      y: 80.3,
      via: [
        { x: 56.2, y: 14.5 }, { x: 52.5, y: 20.5 }, { x: 52.2, y: 26 }, { x: 50.3, y: 31.5 }, { x: 48.5, y: 32.6 }, { x: 45.6, y: 35.8 },
        { x: 45.4, y: 42 }, { x: 42, y: 48 }, { x: 38, y: 58 }, { x: 34.5, y: 67 }, { x: 31.5, y: 73.5 },
      ],
    },
    // Shortcut: back up the steps by the courtyard door, west along the gallery and down the curved stairs.
    s7: {
      map: "courtyard",
      x: 27.5,
      y: 58.6,
      via: [
        { x: 53.5, y: 58.6 }, { x: 50.5, y: 60.2 }, { x: 49.2, y: 62.2 }, { x: 51, y: 63.4 }, { x: 53.3, y: 64.8 }, { x: 52.3, y: 65.9 },
        { x: 48.5, y: 65.4 }, { x: 44, y: 64.6 }, { x: 40, y: 62.8 }, { x: 38.3, y: 62.2 }, { x: 36.9, y: 64.6 }, { x: 36, y: 66.6 },
        { x: 35.2, y: 67.9 }, { x: 34.2, y: 69.6 }, { x: 32.6, y: 70.6 }, { x: 30.6, y: 67.5 }, { x: 29, y: 62.5 },
      ],
    },
    // East along the gallery to the room above the cells.
    s8: {
      map: "wall-walk",
      x: 55.1,
      y: 77.1,
      via: [
        { x: 26.5, y: 76.3 }, { x: 31, y: 77.6 }, { x: 37, y: 80.3 }, { x: 43, y: 83.6 }, { x: 48, y: 85.8 }, { x: 51.3, y: 85.2 },
        { x: 53.5, y: 83 }, { x: 54.6, y: 80 },
      ],
    },
    // Out through the room's far corner, up the east wall walk and west along the walkway above the courtyard.
    s9: {
      map: "wall-walk",
      x: 61.6,
      y: 51.4,
      via: [
        { x: 59.5, y: 81.5 }, { x: 63, y: 87.3 }, { x: 66.5, y: 88 }, { x: 67.5, y: 84 }, { x: 69, y: 78 }, { x: 70.6, y: 71 },
        { x: 71.8, y: 64.5 }, { x: 70.5, y: 60 }, { x: 66.5, y: 56.8 }, { x: 64, y: 54 },
      ],
    },
    // Down the round stair tower, up the tail and into the library.
    s10: { map: "lower-observatory", x: 57.4, y: 43.3, via: [{ x: 50.6, y: 80 }, { x: 49.9, y: 74.5 }, { x: 51.5, y: 66 }] },
    // The ramp ends where its arc meets the passage up into Nandos' room.
    s11: {
      map: "godfreys-chamber",
      x: 59,
      y: 53.3,
      via: [{ x: 50.6, y: 89 }, { x: 50.9, y: 84.5 }, { x: 51.6, y: 79.5 }, { x: 53, y: 75.5 }, { x: 55.5, y: 68 }, { x: 57.5, y: 60 }],
    },
    // Through the door behind Nandos, east along the walled passage and round its end into Arugal's chamber.
    s12: {
      map: "godfreys-chamber",
      x: 63.9,
      y: 20,
      via: [
        { x: 59.6, y: 47.5 }, { x: 63, y: 46.8 }, { x: 66.5, y: 48 }, { x: 70.5, y: 48.8 }, { x: 73.4, y: 46.5 }, { x: 73.8, y: 42 },
        { x: 72.6, y: 36.5 }, { x: 71.5, y: 31 }, { x: 66, y: 28.5 }, { x: 64.3, y: 24 },
      ],
    },
  },
  links: [
    { map: "courtyard", x: 39.6, y: 42, to: "dining-hall", label: "On to Dining Hall", via: [{ x: 53, y: 54.5 }, { x: 46, y: 51 }, { x: 42, y: 46.5 }] },
    { map: "dining-hall", x: 59, y: 13, to: "courtyard", label: "Back to The Courtyard" },
    { map: "courtyard", x: 31.8, y: 73.2, to: "wall-walk", label: "On to The Wall Walk", via: [{ x: 27.6, y: 63 }, { x: 28.4, y: 68.5 }, { x: 30, y: 72.4 }] },
    { map: "wall-walk", x: 23.2, y: 74.2, to: "courtyard", label: "Back to The Courtyard" },
    { map: "wall-walk", x: 41.6, y: 44.6, to: "lower-observatory", label: "On to Lower Observatory", via: [{ x: 57, y: 49.5 }, { x: 51, y: 48 }, { x: 47, y: 46.8 }] },
    { map: "lower-observatory", x: 51.8, y: 85, to: "wall-walk", label: "Back to The Wall Walk" },
    { map: "lower-observatory", x: 62.8, y: 31, to: "godfreys-chamber", label: "On to Arugal's Chamber", via: [{ x: 59.5, y: 36.3 }] },
    { map: "godfreys-chamber", x: 51.2, y: 93, to: "lower-observatory", label: "Back to Lower Observatory" },
  ],
  pois: [
    { map: "courtyard", x: 33.8, y: 56.8, label: "Hammer" },
    { map: "lower-observatory", x: 46.3, y: 62.6, label: "Book" },
  ],
};

export default maps;
