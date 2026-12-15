import type { DungeonMaps } from "@/lib/visuals";

// Maps: Blizzard's in-game maps of Blackrock Spire (zone 1583, the original layout), served by Wowhead and
// shared with Lower Blackrock Spire. Floors 4-6 are the Cataclysm Classic copies. Their floor 7 (Blackrock
// Stadium: Goraluk's hall, Rend's arena, The Furnace and the Spire Throne) isn't on Wowhead's Cataclysm image
// server, so that floor is the current game's copy of the same original map (1022x668; it lines up with the
// other floors to within half a percent).
// Positions: Emberseer, the Blackrock Altar, Father Flame, Doomrigger's Coffer, the Darkstone Tablet, the Seal
// door, Goraluk, The Beast, the Valthalak brazier and Drakkisath are recorded spawn points (their x/y fit these
// maps; the recorded floor numbers often don't, so each floor was read from the map's highlighted areas).
// Rend's arena is pinned on the arena floor, and the Blackhand guards in the room where their recorded spawns
// cluster. Floor links and lines were placed from the maps.
const cata = { by: "Blizzard Entertainment, via Wowhead", url: "https://www.wowhead.com/cata/zone=1583" };
const retail = { by: "Blizzard Entertainment, via Wowhead", url: "https://www.wowhead.com/zone=1583" };

// Up the ramp along the Rookery's west wall onto the balcony above it.
const upRamp = [
  { x: 29, y: 40.4 },
  { x: 29, y: 35.6 },
  { x: 29.4, y: 34 },
];

const maps: DungeonMaps = {
  maps: [
    { id: "hall-of-blackhand", label: "Hall of Blackhand", src: "/visuals/blackrock-spire/map-hall-of-blackhand.webp", width: 1024, height: 683, credit: cata },
    { id: "dragonspire-hall", label: "Dragonspire Hall", src: "/visuals/blackrock-spire/map-dragonspire-hall.webp", width: 1024, height: 683, credit: cata },
    { id: "rookery", label: "The Rookery", src: "/visuals/blackrock-spire/map-rookery.webp", width: 1024, height: 683, credit: cata },
    { id: "blackrock-stadium", label: "Blackrock Stadium", src: "/visuals/blackrock-spire/map-blackrock-stadium.webp", width: 1022, height: 668, credit: retail },
  ],
  portal: { map: "hall-of-blackhand", x: 26.1, y: 38.3 },
  pins: {
    // The Seal door at the top of the stairs (a little north of its recorded spot, clear of the floor button).
    s1: { map: "dragonspire-hall", x: 37.2, y: 29.4 },
    // The round lower half of the hall, with rune chambers around it.
    s2: { map: "dragonspire-hall", x: 37, y: 24.6 },
    s3: {
      map: "rookery",
      x: 30.3,
      y: 27.1,
      via: [
        { x: 30.5, y: 18 },
        { x: 30.4, y: 22 },
      ],
    },
    // Doomrigger's Coffer and the Darkstone Tablet lie a step apart; the pin sits just above them.
    s4: {
      map: "rookery",
      x: 33.75,
      y: 39,
      via: [
        { x: 30.4, y: 30 },
        { x: 30.4, y: 32.6 },
        { x: 30.8, y: 36.6 },
      ],
    },
    // Father Flame against the Rookery's east wall (pinned just inside the wall).
    s5: { map: "rookery", x: 38.5, y: 38.6 },
    // Goraluk at the west end of the upper hall, reached through the balcony's west opening.
    s6: {
      map: "blackrock-stadium",
      x: 29.1,
      y: 26.2,
      via: [...upRamp, { x: 30.4, y: 34 }, { x: 30.4, y: 29 }],
    },
    // Rend's arena: along the balcony, through the upper hall and round to the arena's south gate.
    s7: {
      map: "blackrock-stadium",
      x: 48.6,
      y: 25.6,
      via: [
        ...upRamp,
        { x: 36.4, y: 34 },
        { x: 36.4, y: 27.6 },
        { x: 40, y: 27.9 },
        { x: 42.5, y: 28.1 },
        { x: 42.5, y: 35.6 },
        { x: 48.7, y: 35.6 },
        { x: 48.6, y: 32.5 },
      ],
    },
    s8: {
      map: "blackrock-stadium",
      x: 64.6,
      y: 30.8,
      via: [
        { x: 48.6, y: 32.5 },
        { x: 48.7, y: 35.6 },
        { x: 54.8, y: 35.6 },
        { x: 54.8, y: 44 },
        { x: 56, y: 47 },
        { x: 58.5, y: 47.2 },
        { x: 61.6, y: 45.5 },
        { x: 63.6, y: 37.6 },
      ],
    },
    s9: {
      map: "blackrock-stadium",
      x: 51.8,
      y: 46.8,
      via: [
        { x: 63.6, y: 37.6 },
        { x: 61.6, y: 45.5 },
        { x: 58.5, y: 47.2 },
        { x: 55, y: 47.6 },
      ],
    },
    // Drakkisath and his guards just inside the Spire Throne (a little south of his recorded spot, clear of the floor button).
    s10: {
      map: "blackrock-stadium",
      x: 33.4,
      y: 45.6,
      via: [
        { x: 49.8, y: 45.8 },
        { x: 45, y: 45.8 },
        { x: 41.4, y: 45.8 },
      ],
    },
  },
  links: [
    // The stairs on the left of the portal room, up to the Seal door.
    {
      map: "hall-of-blackhand",
      x: 37.2,
      y: 33,
      to: "dragonspire-hall",
      label: "On to Dragonspire Hall",
      via: [
        { x: 29, y: 38.4 },
        { x: 33.5, y: 38.4 },
        { x: 36.6, y: 35.2 },
      ],
    },
    { map: "dragonspire-hall", x: 37.3, y: 36.6, to: "hall-of-blackhand", label: "Back to Hall of Blackhand" },
    // Emberseer's door at the back of the hall, then the stairs and a narrow passage down to the Hall of Binding.
    {
      map: "dragonspire-hall",
      x: 30.5,
      y: 14.2,
      to: "rookery",
      label: "On to The Rookery",
      via: [
        { x: 37, y: 21.2 },
        { x: 35.6, y: 17.6 },
        { x: 33.5, y: 15.6 },
        { x: 33.2, y: 13.2 },
        { x: 31, y: 13 },
      ],
    },
    { map: "rookery", x: 30.5, y: 14.2, to: "dragonspire-hall", label: "Back to Dragonspire Hall" },
    // The ramp at the Rookery's south-west corner, up to the balcony and the upper Hall of Blackhand. Both labels run
    // left, toward the map's edge, clear of the step markers east of the ramp.
    { map: "rookery", x: 29.6, y: 42.4, to: "blackrock-stadium", label: "On to Blackrock Stadium", side: "left" },
    { map: "blackrock-stadium", x: 29.6, y: 41.9, to: "rookery", label: "Back to The Rookery", side: "left" },
  ],
  pois: [
    { map: "rookery", x: 32.9, y: 27.1, label: "Altar" },
    { map: "blackrock-stadium", x: 61, y: 43.7, label: "Brazier" },
  ],
};

export default maps;
