import type { DungeonMaps } from "@/lib/visuals";

// Maps: Blizzard's in-game maps of Blackrock Depths, floor 1 (Detention Block) and floor 2 (Shadowforge City),
// as Wowhead serves them for Cataclysm Classic (wow.zamimg.com/images/wow/cata/maps/enus/original/1584-1.jpg, -2.jpg).
// Positions: boss, NPC and object spawn points from a Wrath-era database, checked against these maps (the Seven at the
// Chest of the Seven, the side trip at the Core Fragment). The database files the Shadowforge Lock under floor 1; it was
// moved to floor 2 with the offset between the two map frames (about +27 to +29 in y). The kegs and Kharan's cell are
// nudged up to 1% so their labels clear the printed names.
// Placed from the guide text: the Ring of Law (arena centre), the Grim Guzzler event (between Plugger and Rocknot),
// the Mold Foundry (Panzor has no fixed spawn), the Lyceum (room centre), the arena floor links (arena entrance) and
// the floor-2 end of the giant-doors links (where Incendius' bridge leaves the Black Anvil).
// Fineous patrols the Hall of Crafting ramp. Blizzard draws his spawn on floor 1, but his pin sits on the ramp as floor 2
// draws it, so the main route changes floor only once, at the arena. Only the optional trip to Bael'Gar uses the
// second pair of links, through the giant doors.
const credit = { by: "Blizzard Entertainment, via Wowhead", url: "https://www.wowhead.com/cata/zone=1584" };

const maps: DungeonMaps = {
  maps: [
    { id: "detention-block", label: "Detention Block", src: "/visuals/blackrock-depths/map-detention-block.webp", width: 1024, height: 683, credit },
    { id: "shadowforge-city", label: "Shadowforge City", src: "/visuals/blackrock-depths/map-shadowforge-city.webp", width: 1024, height: 683, credit },
  ],
  portal: { map: "detention-block", x: 33, y: 79 },
  pins: {
    // Detention Block: Gerstahn's room at the foot of the central cross.
    s2: {
      map: "detention-block",
      x: 47.6,
      y: 93,
      via: [
        { x: 34.6, y: 77.4 },
        { x: 36.6, y: 76.5 },
        { x: 40, y: 76.1 },
        { x: 43.6, y: 76.8 },
        { x: 46, y: 77.6 },
        { x: 46.35, y: 79.3 },
        { x: 46.4, y: 82.3 },
        { x: 46.9, y: 86 },
        { x: 47.4, y: 89.8 },
      ],
    },
    // Optional: Grebmar's room under the arena, off the hallway that rings it (Roccor patrols that hallway).
    s3: {
      map: "detention-block",
      x: 50.1,
      y: 63.2,
      via: [
        { x: 47.4, y: 89.8 },
        { x: 46.9, y: 86 },
        { x: 46.4, y: 82.3 },
        { x: 46.35, y: 79.3 },
        { x: 46, y: 77.4 },
        { x: 46.4, y: 74.6 },
        { x: 47.8, y: 72.6 },
        { x: 49.6, y: 71.9 },
        { x: 51.6, y: 71.2 },
        { x: 51.6, y: 68.6 },
        { x: 51, y: 66 },
      ],
    },
    // Ring of Law: arena centre.
    s4: { map: "shadowforge-city", x: 50.5, y: 91 },
    // Out the East Garrison gate, up the stairs, round the stands by the inner railing, down the Shrine hallway.
    s5: {
      map: "shadowforge-city",
      x: 54.2,
      y: 96.5,
      via: [
        { x: 47.4, y: 90.3 },
        { x: 45.4, y: 90.3 },
        { x: 46.9, y: 88 },
        { x: 48.5, y: 87.2 },
        { x: 50.5, y: 86.9 },
        { x: 52.5, y: 87.2 },
        { x: 53.8, y: 88.4 },
        { x: 55, y: 89.9 },
        { x: 56.5, y: 90 },
        { x: 56.5, y: 93.4 },
        { x: 55.4, y: 95.2 },
      ],
    },
    // Up the Shrine hallway (the bridge), through the Domicile, onto the Hall of Crafting balcony and down the ramp.
    s6: {
      map: "shadowforge-city",
      x: 65.6,
      y: 57.6,
      via: [
        { x: 55.4, y: 95.2 },
        { x: 56.5, y: 93.4 },
        { x: 56.5, y: 87 },
        { x: 56.5, y: 80 },
        { x: 56.4, y: 74.6 },
        { x: 56.4, y: 71.5 },
        { x: 56.8, y: 69.6 },
        { x: 57.5, y: 68.6 },
        { x: 57.9, y: 66.6 },
        { x: 58.6, y: 64.4 },
        { x: 59.2, y: 62.4 },
        { x: 59.8, y: 60.8 },
        { x: 62.6, y: 60.4 },
        { x: 64.6, y: 60.3 },
        { x: 65.2, y: 59.2 },
      ],
    },
    // Optional: the Black Vault, through the door on the top balcony.
    s7: {
      map: "shadowforge-city",
      x: 60.7,
      y: 69,
      via: [
        { x: 65.2, y: 59.2 },
        { x: 64.6, y: 60.3 },
        { x: 62.6, y: 60.4 },
        { x: 59.8, y: 60.8 },
        { x: 59.2, y: 62.4 },
        { x: 59.6, y: 64.4 },
      ],
    },
    // Optional: down the rest of the ramp and over the bridge to the Black Anvil.
    s8: {
      // On the bridge just north-east of the anvil, so the marker leaves the giant-doors button clear.
      map: "shadowforge-city",
      x: 57.2,
      y: 58.8,
      via: [
        { x: 66, y: 56.2 },
        { x: 64.9, y: 54.2 },
        { x: 63.6, y: 52.6 },
        { x: 61.6, y: 52.4 },
        { x: 60.4, y: 53.8 },
        { x: 59, y: 56 },
        { x: 57.7, y: 58.2 },
      ],
    },
    // Optional: Bael'Gar at the west end of the Dark Iron Highway. Over Incendius' bridge and through the giant doors
    // (the "giant-doors" links), then down the highway and west at the fork (south leads to the Shadowforge Gate).
    s9: {
      map: "detention-block",
      x: 24,
      y: 51.6,
      link: "giant-doors",
      via: [
        { x: 43, y: 51.8 },
        { x: 41.6, y: 54.6 },
        { x: 40, y: 57.4 },
        { x: 38, y: 59.8 },
        { x: 35.8, y: 60.6 },
        { x: 33.4, y: 60.6 },
        { x: 31.4, y: 60 },
        { x: 29.6, y: 58.9 },
        { x: 28, y: 57.6 },
        { x: 26.6, y: 56.2 },
      ],
    },
    // Back to the East Garrison, down to the Shadowforge Lock, then the upper hallway and the left-hand stairs.
    s10: {
      map: "shadowforge-city",
      x: 36.6,
      y: 84.4,
      via: [
        { x: 65.2, y: 59.2 },
        { x: 64.6, y: 60.3 },
        { x: 62.6, y: 60.4 },
        { x: 59.8, y: 60.8 },
        { x: 59.2, y: 62.4 },
        { x: 58.6, y: 64.4 },
        { x: 57.9, y: 66.6 },
        { x: 57.5, y: 68.6 },
        { x: 56.8, y: 69.6 },
        { x: 56.4, y: 71.5 },
        { x: 56.4, y: 74.6 },
        { x: 56.5, y: 80 },
        { x: 56.5, y: 87 },
        { x: 56.5, y: 90 },
        { x: 55, y: 89.9 },
        { x: 53.8, y: 88.4 },
        { x: 52.5, y: 87.2 },
        { x: 50.5, y: 86.9 },
        { x: 48.5, y: 87.2 },
        { x: 46.9, y: 88 },
        { x: 45.4, y: 90.3 },
        { x: 43.6, y: 90.4 },
        { x: 41, y: 89.2 },
        { x: 42.8, y: 88.6 },
        { x: 45.6, y: 87.3 },
        { x: 46.8, y: 85.8 },
        { x: 46.8, y: 81.6 },
        { x: 45.8, y: 79.6 },
        { x: 44.6, y: 77.6 },
        { x: 43.6, y: 74.8 },
        { x: 41.4, y: 74.4 },
        { x: 39.6, y: 75.2 },
        { x: 38.6, y: 76.8 },
        { x: 37.6, y: 78.4 },
        { x: 36.6, y: 80.4 },
      ],
    },
    // Right-hand stairs into the Manufactory; Argelmach in the room straight across.
    s11: {
      map: "shadowforge-city",
      x: 36.9,
      y: 65,
      via: [
        { x: 36.6, y: 80.4 },
        { x: 37.2, y: 78 },
        { x: 36.9, y: 75.6 },
        { x: 36.5, y: 73.2 },
        { x: 36.5, y: 69.6 },
        { x: 36.7, y: 67.6 },
      ],
    },
    // Across the bridge from the Manufactory into the Grim Guzzler: Plugger's bar and Rocknot.
    s12: {
      map: "shadowforge-city",
      x: 50.3,
      y: 61.5,
      via: [
        { x: 36.7, y: 67.6 },
        { x: 37.6, y: 70.2 },
        { x: 40.4, y: 70.2 },
        { x: 42, y: 68.6 },
        { x: 44.5, y: 67 },
        { x: 47, y: 65.5 },
        { x: 48.6, y: 63.6 },
      ],
    },
    // Through the Bar Door, along the balcony and left into the Chamber of Enchantment.
    s13: {
      map: "shadowforge-city",
      x: 53.8,
      y: 48.8,
      via: [
        { x: 51.8, y: 62.2 },
        { x: 53.2, y: 62.6 },
        { x: 54.2, y: 61 },
        { x: 54.5, y: 58.2 },
        { x: 53.9, y: 55.6 },
        { x: 53.5, y: 53 },
        { x: 53.6, y: 51 },
      ],
    },
    // Mold Foundry: down the ramp from the Chamber's other door.
    s14: {
      map: "shadowforge-city",
      x: 48.6,
      y: 36,
      via: [
        { x: 52.4, y: 46.6 },
        { x: 50.6, y: 44.2 },
        { x: 49.2, y: 41.8 },
        { x: 48.6, y: 39.6 },
      ],
    },
    // Summoners' Tomb: the Seven, where the Chest of the Seven appears.
    s15: {
      map: "shadowforge-city",
      x: 54.4,
      y: 23.7,
      via: [
        { x: 49.4, y: 33 },
        { x: 50.6, y: 30 },
        { x: 52, y: 27.6 },
      ],
    },
    // Optional: out of the Tomb, turn right over the bridge to the Molten Core portal and the Core Fragment.
    s16: {
      map: "shadowforge-city",
      x: 69.3,
      y: 37,
      via: [
        { x: 56.4, y: 22.6 },
        { x: 58.4, y: 22 },
        { x: 59.6, y: 24 },
        { x: 61, y: 26.8 },
        { x: 62.5, y: 29.6 },
        { x: 64, y: 32.2 },
        { x: 65.4, y: 34.4 },
        { x: 65.7, y: 36.6 },
        { x: 67.4, y: 38.6 },
      ],
    },
    // The Lyceum: straight on from the Tomb.
    s17: {
      map: "shadowforge-city",
      x: 65,
      y: 16.6,
      via: [
        { x: 56.4, y: 22.6 },
        { x: 58.2, y: 21.1 },
        { x: 60.4, y: 19 },
        { x: 62.6, y: 17.6 },
      ],
    },
    // The Iron Hall: Magmus near the back.
    s18: {
      map: "shadowforge-city",
      x: 81.7,
      y: 11.9,
      via: [
        { x: 68.6, y: 12.4 },
        { x: 74.8, y: 11.6 },
      ],
    },
    // The Imperial Seat: Emperor Thaurissan and Moira.
    s19: { map: "shadowforge-city", x: 93.2, y: 11.9, via: [{ x: 85.1, y: 11.9 }] },
  },
  links: [
    {
      map: "detention-block",
      x: 56.4,
      y: 62.4,
      to: "shadowforge-city",
      label: "On to Shadowforge City",
      via: [
        { x: 47.4, y: 89.8 },
        { x: 46.9, y: 86 },
        { x: 46.4, y: 82.3 },
        { x: 46.35, y: 79.3 },
        { x: 46, y: 77.4 },
        { x: 46.4, y: 74.6 },
        { x: 47.8, y: 72.6 },
        { x: 49.6, y: 71.9 },
        { x: 52, y: 71.3 },
        { x: 54, y: 70.2 },
        { x: 55.2, y: 68.6 },
        { x: 56, y: 66.6 },
        { x: 56.4, y: 64.4 },
      ],
    },
    {
      map: "shadowforge-city",
      x: 50.6,
      y: 84.2,
      to: "detention-block",
      label: "Back to Detention Block",
    },
    // Second way between the floors, only for the optional trip to Bael'Gar: from the Hall of Crafting ramp (s6) down to
    // the Black Anvil, then over Incendius' bridge to the giant doors. Floor 2 doesn't draw that bridge (it runs below
    // the Grim Guzzler), so this button sits where the bridge leaves the anvil.
    {
      map: "shadowforge-city",
      id: "giant-doors",
      x: 54.4,
      y: 63.8,
      to: "detention-block",
      label: "Giant doors to the Highway",
      via: [
        { x: 66, y: 56.2 },
        { x: 64.9, y: 54.2 },
        { x: 63.6, y: 52.6 },
        { x: 61.6, y: 52.4 },
        { x: 60.4, y: 53.8 },
        { x: 59, y: 56 },
        { x: 57.7, y: 58.2 },
        { x: 56.2, y: 60.1 },
      ],
    },
    // The Giant Doors object at the floor-1 end of Incendius' bridge.
    { map: "detention-block", id: "giant-doors", x: 44.6, y: 49.4, to: "shadowforge-city", label: "Giant doors to Shadowforge City" },
  ],
  pois: [
    { map: "detention-block", x: 36, y: 73.6, label: "Shadowforge Gate" },
    { map: "detention-block", x: 40.8, y: 66.8, label: "Garrison door" },
    { map: "detention-block", x: 52.1, y: 82.4, label: "Kharan's cell" },
    { map: "detention-block", x: 49.8, y: 86.8, label: "Gor'shak's cell" },
    { map: "shadowforge-city", x: 40.7, y: 89.4, label: "Shadowforge Lock" },
    { map: "shadowforge-city", x: 48, y: 59.2, label: "Kegs" },
    { map: "shadowforge-city", x: 67.4, y: 28.7, label: "Black Forge" },
    { map: "shadowforge-city", x: 71.7, y: 6.9, label: "North brazier" },
    { map: "shadowforge-city", x: 71.7, y: 16.9, label: "South brazier" },
  ],
};

export default maps;
