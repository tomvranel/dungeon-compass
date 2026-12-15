import type { DungeonMaps } from "@/lib/visuals";

// Blizzard's in-game maps of the instance (two floors, the Cataclysm Classic copies of the original layout), served by
// Wowhead; Method's guide shows the same upper floor (its lower-floor picture is a later redraw). Tab names are the
// in-game floor names. The bosses, the keystone and the keeper of the Discs sit at their recorded spawn points
// (Wrath-era database, same map bounds); Galgann is recorded on the rim of Dig Three, so his pin sits just inside the
// room. The database files the Stonekeepers' altar under the lower floor at Archaedas's own x/y. The lower map is drawn
// at about twice the upper map's scale, and converted back, that spot is the middle of the round room on the upper map,
// so step 11 is pinned there. The lines keep to the open floor between the drawn walls and were checked against
// recorded trash spawns. The front portal opens into the east wing of the Hall of the Keepers, which joins the pillared
// central hall only through the side corridors. The back door from Dustwind Gulch is the second swirl, behind the
// Echomok Door just south of the Obsidian Sentinel. From the round room the ramp hallway leaves through the small
// north-west annex and runs down the long diagonal hall. On the lower map it comes round to the south-east door of
// Archaedas's chamber.
const credit = { by: "Blizzard Entertainment, via Wowhead", url: "https://www.wowhead.com/cata/zone=1337" };
const p = (x: number, y: number) => ({ x, y });

// Hall of the Keepers: the corridor from the central hall down to Dig Two.
const toDigTwo = [p(56.7, 76.5), p(56.6, 83), p(57.3, 85.2), p(58.4, 86.2), p(59.1, 87.8), p(59.1, 89.6), p(59.3, 91.4), p(59.5, 93.1)];
// The caves: from Echomok Cavern up to the three-way junction, round the rock to the passage west of the cross room,
// and into the Temple Hall's west aisle.
const echomokToJunction = [p(29.9, 60.5), p(29.9, 58), p(31.3, 56.4), p(32.4, 54), p(33.4, 54)];
const junctionToTemple = [p(35.3, 56.4), p(35.8, 56.4), p(36.7, 55.1), p(36.2, 50.8), p(37.4, 49), p(45.1, 49), p(45.5, 48.5), p(45.5, 41.9), p(46.1, 41.1)];
// Dig Three to the pillared room next to the Stone Vault.
const digThreeToVault = [p(27.6, 33.9), p(28.9, 34.4), p(30.3, 34.7), p(32.3, 30.3), p(32.3, 27.8), p(28.1, 22), p(27.4, 22), p(24.2, 26.6), p(23.5, 26.6)];

const maps: DungeonMaps = {
  maps: [
    { id: "hall-of-the-keepers", label: "Hall of the Keepers", src: "/visuals/uldaman/map-hall-of-the-keepers.webp", width: 1024, height: 683, credit },
    { id: "khaz-goroths-seat", label: "Khaz'Goroth's Seat", src: "/visuals/uldaman/map-khaz-goroths-seat.webp", width: 1024, height: 683, credit },
  ],
  portal: { map: "hall-of-the-keepers", x: 67.7, y: 72.6 },
  pins: {
    // The Lost Dwarves and their chest, in Dig Two.
    s3: {
      map: "hall-of-the-keepers",
      x: 58.6,
      y: 93.9,
      via: [p(65.5, 72.6), p(65.5, 80.6), p(64.8, 81.8), p(62.5, 81.8), p(61.8, 80.6), p(61.8, 75.6), p(57.4, 75.6), ...toDigTwo],
    },
    // Revelosh: back up to the west wing's bottom corridor and into his pillared room.
    s4: {
      map: "hall-of-the-keepers",
      x: 54.1,
      y: 72.2,
      via: [...[...toDigTwo].reverse().slice(0, 7), p(56, 81.4), p(54, 81.4), p(53.3, 80.4), p(53.3, 75.6), p(53.5, 74.2)],
    },
    // Ironaya, behind the sealed door on the Map Chamber's west side.
    s5: { map: "hall-of-the-keepers", x: 37.5, y: 73.8, via: [p(52, 72.8), p(48.3, 73.1), p(46.3, 75.3), p(42.6, 76.2), p(40.2, 73.8), p(39.2, 73.7)] },
    // Into the second half: the basilisk passage north-west of the Map Chamber.
    s6: { map: "hall-of-the-keepers", x: 36.2, y: 64.3, via: [p(39.2, 73.7), p(42.5, 73.1), p(43.7, 71.3), p(43.7, 68.5), p(42.2, 66.5), p(38.6, 64.1)] },
    s7: { map: "hall-of-the-keepers", x: 28.8, y: 61.8, via: [p(36.2, 58.4), ...[...echomokToJunction].reverse()] },
    s8: { map: "hall-of-the-keepers", x: 47.4, y: 41.7, via: [...echomokToJunction, ...junctionToTemple] },
    s9: {
      map: "hall-of-the-keepers",
      x: 26.1,
      y: 34.7,
      via: [
        ...[...junctionToTemple].reverse(),
        p(32.8, 53.1), p(32.8, 49.2), p(31.5, 47), p(31, 44.4), p(31, 43.2), p(33.4, 39.2), p(33.5, 36.3), p(31.5, 34.3), p(29.5, 34.6), p(27.6, 33.9),
      ],
    },
    s10: { map: "hall-of-the-keepers", x: 21.2, y: 24.8, via: digThreeToVault },
    // The round room of the Stonekeepers, above Archaedas.
    s11: {
      map: "hall-of-the-keepers",
      x: 41.2,
      y: 16.5,
      via: [
        p(23.5, 26.6), p(24.2, 26.6), p(27.4, 22), p(28.1, 22), p(32.7, 28), p(34.4, 28.1), p(35.6, 29.4), p(39, 29.9),
        p(40.9, 33.2), p(42.6, 33.2), p(44.9, 30.3), p(44.9, 26.6), p(42.9, 20.1),
      ],
    },
    // Down the ramp hallway, round its bend and in through the chamber's south-east door.
    s12: {
      map: "khaz-goroths-seat",
      x: 55.4,
      y: 50.6,
      via: [
        p(65.7, 45.5), p(66.7, 48.5), p(67.4, 51.5), p(68.6, 55), p(68.6, 57.5), p(66.5, 59.5), p(64.5, 61.4), p(62.3, 62.6),
        p(60.2, 62.4), p(58.4, 59.6), p(57.2, 56),
      ],
    },
    // The Lore Keeper of Norgannon in the vault behind Archaedas.
    s13: { map: "khaz-goroths-seat", x: 48.5, y: 36.6, via: [p(53.6, 45.5), p(52.2, 41.5), p(51, 38.6)] },
  },
  links: [
    {
      map: "hall-of-the-keepers",
      to: "khaz-goroths-seat",
      x: 48.4,
      y: 17,
      label: "On to Khaz'Goroth's Seat",
      via: [p(39.7, 11.7), p(39.6, 9.4), p(40.6, 7.6), p(42.5, 6.4), p(44.3, 5.3), p(45.6, 7), p(45.9, 9.6), p(46.5, 11.2), p(47.1, 13), p(47.7, 15)],
    },
    { map: "khaz-goroths-seat", to: "hall-of-the-keepers", x: 64.6, y: 42.3, label: "Back to Hall of the Keepers" },
  ],
  pois: [
    { map: "hall-of-the-keepers", x: 45.4, y: 73.7, label: "Keystone" },
    { map: "hall-of-the-keepers", x: 28.7, y: 69.6, label: "Back door" },
  ],
};

export default maps;
