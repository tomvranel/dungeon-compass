import type { DungeonMaps } from "@/lib/visuals";

// Maps: Blizzard's in-game maps of Blackrock Spire (zone 1583, Cataclysm Classic floors 1-6, the original
// layout), served by Wowhead and shared with Upper Blackrock Spire. Map ids follow the game's floor names;
// labels name the part of each floor this wing uses.
// Positions: bosses, Vaelan, the Roughshod Pikes and Urok's Tribute Pile are recorded spawn points (their x/y
// fit these maps; the recorded floor numbers often don't, so each floor was read from the map's highlighted
// areas). The orc camp pin sits between Bannok Grimaxe's two spawn points. Floor links and lines were placed
// from the maps.
const credit = { by: "Blizzard Entertainment, via Wowhead", url: "https://www.wowhead.com/cata/zone=1583" };

// The tunnels' far side: from Mother Smolderweb west through the rocky tunnel to the ramp up to Urok's landing.
const toRamp = [
  { x: 61.5, y: 75.2 },
  { x: 57.8, y: 75.4 },
  { x: 53, y: 75.2 },
  { x: 51.5, y: 74.4 },
  { x: 50.2, y: 73.4 },
  { x: 48.4, y: 72.7 },
  { x: 47.2, y: 71.3 },
];

// From Halycon's den along the corridor and up the narrow passage into the Bloodaxe area.
const toBloodaxe = [
  { x: 37.6, y: 82 },
  { x: 37.8, y: 80 },
  { x: 39.9, y: 79.8 },
  { x: 39.9, y: 76.5 },
  { x: 39.6, y: 73.8 },
  { x: 36.5, y: 72.8 },
  { x: 35, y: 71 },
  { x: 35.2, y: 68.5 },
];

const maps: DungeonMaps = {
  maps: [
    { id: "hall-of-blackhand", label: "Hall of Blackhand", src: "/visuals/blackrock-spire/map-hall-of-blackhand.webp", width: 1024, height: 683, credit },
    { id: "hordemar-city", label: "Hordemar City", src: "/visuals/blackrock-spire/map-hordemar-city.webp", width: 1024, height: 683, credit },
    { id: "skitterweb-tunnels", label: "Skitterweb Tunnels", src: "/visuals/blackrock-spire/map-skitterweb-tunnels.webp", width: 1024, height: 683, credit },
    { id: "tazzalaor", label: "Tazz'Alaor", src: "/visuals/blackrock-spire/map-tazzalaor.webp", width: 1024, height: 683, credit },
    { id: "dragonspire-hall", label: "Halycon's Lair", src: "/visuals/blackrock-spire/map-dragonspire-hall.webp", width: 1024, height: 683, credit },
    { id: "rookery", label: "Chamber of Battle", src: "/visuals/blackrock-spire/map-rookery.webp", width: 1024, height: 683, credit },
  ],
  portal: { map: "hall-of-blackhand", x: 26.1, y: 38.3 },
  pins: {
    // Vaelan on the ledge above the door into Hordemar City.
    s2: {
      map: "hall-of-blackhand",
      x: 47.8,
      y: 41.9,
      via: [
        { x: 29, y: 38.4 },
        { x: 35.5, y: 38.5 },
        { x: 37.3, y: 41 },
        { x: 38.3, y: 43.2 },
        { x: 38.4, y: 48.3 },
        { x: 40.3, y: 48.3 },
        { x: 40.9, y: 45.8 },
        { x: 43.3, y: 44.2 },
        { x: 46.6, y: 44 },
        { x: 48.3, y: 43.2 },
      ],
    },
    // Roughshod Pikes against the far wall, past both bridges.
    s3: {
      map: "hordemar-city",
      x: 66.4,
      y: 57.4,
      via: [
        { x: 49.5, y: 45.8 },
        { x: 53, y: 43.5 },
        { x: 56.9, y: 44 },
        { x: 59.3, y: 43.2 },
        { x: 61.6, y: 43 },
        { x: 63.8, y: 42.6 },
        { x: 66.2, y: 43.6 },
        { x: 66.6, y: 47.3 },
        { x: 66.5, y: 51 },
      ],
    },
    // The ogre hallway between the bridge area and Mok'Doom.
    s4: {
      map: "hordemar-city",
      x: 50,
      y: 57.8,
      via: [
        { x: 65, y: 60.3 },
        { x: 61.5, y: 60.6 },
        { x: 58.5, y: 59 },
        { x: 56.5, y: 57.8 },
      ],
    },
    s5: { map: "hordemar-city", x: 35.8, y: 56, via: [{ x: 43.5, y: 57.6 }, { x: 39, y: 57.2 }] },
    // Vosh'gajin's room below the troll quarters (pinned a little south of her recorded spot, clear of the floor buttons).
    s6: {
      map: "skitterweb-tunnels",
      x: 55.6,
      y: 72.7,
      via: [
        { x: 53.2, y: 53.5 },
        { x: 54.2, y: 55.5 },
        { x: 54.2, y: 59 },
        { x: 55.5, y: 62.3 },
        { x: 55.5, y: 66.5 },
      ],
    },
    // Down the big staircase into the hall, then north along Voone's purple hallway to its end.
    s7: {
      map: "tazzalaor",
      link: "stairs",
      x: 53,
      y: 54.5,
      via: [
        { x: 55.6, y: 63.2 },
        { x: 54.4, y: 61.8 },
        { x: 52.6, y: 61.3 },
        { x: 52.6, y: 57.5 },
      ],
    },
    // Out of the hall's north-east corner and round the bottom of Hordemar City to the orc camp on its west side
    // (Bannok Grimaxe spawns here).
    s8: {
      map: "tazzalaor",
      x: 48.2,
      y: 60,
      via: [
        { x: 52.6, y: 57.5 },
        { x: 52.6, y: 61.3 },
        { x: 54.4, y: 61.8 },
        { x: 56.5, y: 61.4 },
        { x: 63, y: 55.5 },
        { x: 66.5, y: 51.5 },
        { x: 66.4, y: 48.5 },
        { x: 62, y: 47.6 },
        { x: 56, y: 47.6 },
        { x: 51.6, y: 47.6 },
        { x: 50.6, y: 50.4 },
        { x: 48.6, y: 52.5 },
        { x: 48.2, y: 55 },
      ],
    },
    s9: { map: "skitterweb-tunnels", link: "ramp", x: 65, y: 74.4, via: [{ x: 58.2, y: 75.2 }, { x: 61.5, y: 74.8 }] },
    // Urok's Tribute Pile on the landing at the top of the ramp.
    s10: { map: "hall-of-blackhand", x: 45.8, y: 53.9, via: [{ x: 45.6, y: 60 }] },
    s11: {
      map: "dragonspire-hall",
      x: 52.9,
      y: 84.3,
      via: [
        { x: 43.5, y: 79.8 },
        { x: 52.7, y: 79.8 },
        { x: 52.8, y: 82.3 },
      ],
    },
    s12: {
      map: "dragonspire-hall",
      x: 39.3,
      y: 84.3,
      via: [
        { x: 52.8, y: 82.3 },
        { x: 52.7, y: 79.8 },
        { x: 41, y: 79.8 },
        { x: 37.8, y: 80 },
        { x: 37.6, y: 82 },
      ],
    },
    s13: { map: "dragonspire-hall", x: 39.5, y: 67.5, via: [...toBloodaxe, { x: 37.5, y: 67.6 }] },
    s14: {
      map: "rookery",
      x: 56.4,
      y: 56.9,
      via: [
        { x: 36.3, y: 60.5 },
        { x: 40.5, y: 60.3 },
        { x: 44, y: 60.3 },
        { x: 50.3, y: 60.3 },
        { x: 54.5, y: 60.3 },
      ],
    },
  },
  links: [
    { map: "hall-of-blackhand", x: 44.3, y: 47, to: "hordemar-city", label: "On to Hordemar City", via: [{ x: 48.3, y: 43.2 }, { x: 46.3, y: 44.2 }] },
    { map: "hordemar-city", x: 46, y: 45.5, to: "hall-of-blackhand", label: "Back to Hall of Blackhand" },
    {
      map: "hordemar-city",
      x: 53.3,
      y: 51.6,
      to: "skitterweb-tunnels",
      label: "On to Skitterweb Tunnels",
      via: [
        { x: 39.5, y: 57.2 },
        { x: 44, y: 57.6 },
        { x: 57, y: 57.8 },
        { x: 58.6, y: 56.5 },
        { x: 58.6, y: 52.2 },
        { x: 56, y: 51.6 },
      ],
    },
    { map: "skitterweb-tunnels", x: 53.3, y: 50.8, to: "hordemar-city", label: "Back to Hordemar City" },
    // Two ways between the troll quarters and Tazz'Alaor's hall: the big staircase in the middle of the hall
    // (taken to Voone) and the ramp south of the orc camp up into the spider tunnels (taken to Mother Smolderweb).
    {
      map: "skitterweb-tunnels",
      id: "stairs",
      x: 59.55,
      y: 57,
      to: "tazzalaor",
      label: "On to Tazz'Alaor",
      via: [{ x: 55.5, y: 66.5 }, { x: 55.5, y: 62.3 }, { x: 56, y: 58.2 }, { x: 59.55, y: 58.2 }],
    },
    { map: "tazzalaor", id: "stairs", x: 57.6, y: 64.2, to: "skitterweb-tunnels", label: "Back to Skitterweb Tunnels" },
    {
      map: "tazzalaor",
      id: "ramp",
      x: 58.2,
      y: 73.8,
      to: "skitterweb-tunnels",
      label: "On to Skitterweb Tunnels",
      via: [{ x: 48.2, y: 63.5 }, { x: 50, y: 66.5 }, { x: 53, y: 69.8 }, { x: 57, y: 70 }, { x: 58.2, y: 71.3 }],
    },
    { map: "skitterweb-tunnels", id: "ramp", x: 58.2, y: 78.7, to: "tazzalaor", label: "Back to Tazz'Alaor", side: "left" },
    // The ramp on the tunnels' far side: up to Urok's landing, from which a passage leads down to the storehouse.
    {
      map: "skitterweb-tunnels",
      x: 45.6,
      y: 59.2,
      to: "hall-of-blackhand",
      label: "On to Hall of Blackhand",
      // Up the west corridor, 9.6% above the Halycon's Lair button so the two round buttons don't touch on a phone. Its
      // label runs left, clear of the Tazz'Alaor button.
      side: "left",
      via: [...toRamp, { x: 47, y: 69 }, { x: 46.6, y: 66.4 }, { x: 45.8, y: 64.6 }],
    },
    { map: "hall-of-blackhand", x: 45.6, y: 64.8, to: "skitterweb-tunnels", label: "Back to Skitterweb Tunnels" },
    { map: "skitterweb-tunnels", x: 47.2, y: 68.8, to: "dragonspire-hall", label: "On to Halycon's Lair", side: "left", via: toRamp },
    { map: "dragonspire-hall", x: 42.9, y: 77.6, to: "skitterweb-tunnels", label: "Back to Skitterweb Tunnels" },
    // Not on the drawn route: the passage from Urok's landing down to the storehouse corridor.
    { map: "hall-of-blackhand", x: 42.9, y: 77.5, to: "dragonspire-hall", label: "On to Halycon's Lair" },
    { map: "dragonspire-hall", x: 35.8, y: 63.5, to: "rookery", label: "On to Chamber of Battle", side: "left", via: [...toBloodaxe, { x: 35.6, y: 66 }] },
    { map: "rookery", x: 35.8, y: 63.5, to: "dragonspire-hall", label: "Back to Halycon's Lair" },
  ],
  pois: [{ map: "hall-of-blackhand", x: 37.9, y: 33.8, label: "UBRS door" }],
};

export default maps;
