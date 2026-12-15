import type { DungeonMaps } from "@/lib/visuals";

// Blizzard's in-game map of the Temple of Atal'Hakkar, as served in Wowhead's Cataclysm Classic set, shows only the
// Pit of Sacrifice level; the troll ring and the Pit of Refuse are not on it. Those two levels are drawn on Wowhead's
// render of the Classic instance (empty black margins cropped), which shows every level at once, so it is used twice:
// as "The Pit of Refuse" and as "The Upper Ring". Positions come from recorded spawn points of the original instance
// (Wrath-era database). On Blizzard's map they are used as recorded: Jammal'an, the four drakes (Weaver's pin moved a
// little east so the hole in the floor stays visible), the Shade, the four braziers, the Avatar's summoning spot, the
// Essence Font and Jammal'an's barrier. For the render, Blizzard's pre-Cataclysm floor maps from that database were
// fitted onto it by their pool, rings and stairs, and the recorded spots carried over: the portal, the six statues
// and the altar, the Spawn of Hakkar's patrol, the six trolls. Atal'alarion is summoned, so he was placed from the
// guide text in the middle of the pool. Lines follow the halls and stairs of those floor maps; the direction of the
// lap round the ring and the jump spot off the last troll's platform are a choice: the guide leaves both open.
const blizzard = { by: "Blizzard Entertainment, via Wowhead", url: "https://www.wowhead.com/cata/zone=1477" };
const render = {
  src: "/visuals/sunken-temple/map-classic-render.webp",
  width: 660,
  height: 648,
  credit: {
    by: "Blizzard Entertainment, via Wowhead (WoW Classic map)",
    url: "https://www.wowhead.com/classic/zone=1477",
  },
};

const maps: DungeonMaps = {
  maps: [
    { id: "refuse", label: "The Pit of Refuse", ...render },
    { id: "ring", label: "The Upper Ring", ...render },
    {
      id: "sacrifice",
      label: "The Pit of Sacrifice",
      src: "/visuals/sunken-temple/map-pit-of-sacrifice.webp",
      width: 1024,
      height: 683,
      credit: blizzard,
    },
  ],
  // The zone-in point in the entrance hall, between the two spiral stairs.
  portal: { map: "refuse", x: 49.6, y: 14.8 },
  pins: {
    // Right from the portal, down the south-west hall and its stairs to the ring round the pit; the Spawn of Hakkar
    // patrols its north half.
    s2: { map: "refuse", x: 50.1, y: 26.6, via: [
      { x: 49.8, y: 18.4 }, { x: 46.3, y: 23.8 }, { x: 43.4, y: 26.9 }, { x: 41.4, y: 28.6 }, { x: 44.7, y: 27.3 }
    ] },
    // Through the north tunnel to the altar's balcony, down the steps into the pool where Atal'alarion appears.
    s3: { map: "refuse", x: 50.2, y: 47.4, via: [
      { x: 49.8, y: 18.4 }, { x: 46.3, y: 23.8 }, { x: 43.4, y: 26.9 }, { x: 41.4, y: 28.6 }, { x: 44.7, y: 27.3 },
      { x: 50.1, y: 26.6 }, { x: 52.7, y: 28.7 }, { x: 54.0, y: 31.1 }, { x: 51.5, y: 33.0 }, { x: 50.5, y: 35.0 },
      { x: 50.3, y: 37.3 }, { x: 50.5, y: 40.3 }, { x: 50.4, y: 43.7 }
    ] },
    // Up the east spiral stair, over its landing and down the stair onto the ring.
    s4: { map: "ring", x: 65.9, y: 34.1, via: [
      { x: 66.5, y: 21.6 }, { x: 68.4, y: 25.0 }, { x: 68.6, y: 29.0 }, { x: 68.0, y: 32.3 }
    ] },
    // One lap of the ring, ending on Hukku's platform.
    s5: { map: "ring", x: 57.1, y: 33.9, via: [
      { x: 69.1, y: 39.6 }, { x: 70.7, y: 47.6 }, { x: 69.1, y: 55.6 }, { x: 64.7, y: 62.4 }, { x: 58.0, y: 67.0 },
      { x: 50.1, y: 68.6 }, { x: 42.2, y: 67.0 }, { x: 35.5, y: 62.4 }, { x: 31.0, y: 55.6 }, { x: 29.5, y: 47.6 },
      { x: 31.0, y: 39.6 }, { x: 35.5, y: 32.7 }, { x: 42.2, y: 28.2 }, { x: 50.1, y: 26.6 }, { x: 53.3, y: 30.3 }
    ] },
    // From the landing round the east side of the hole to the eastern (south-east) passage.
    s6: { map: "sacrifice", x: 56.5, y: 52.0, via: [{ x: 55.6, y: 42.5 }, { x: 57.0, y: 46.8 }] },
    // Along the passage, then north through Jammal'an's barrier into the Lair of the Chosen.
    s7: { map: "sacrifice", x: 76.1, y: 37.5, via: [
      { x: 58.8, y: 55.2 }, { x: 62.0, y: 57.3 }, { x: 65.5, y: 59.6 }, { x: 69.0, y: 62.0 }, { x: 72.5, y: 63.8 },
      { x: 75.6, y: 63.2 }, { x: 76.1, y: 60.0 }, { x: 76.0, y: 56.8 }, { x: 76.0, y: 51.0 }, { x: 76.1, y: 44.0 }
    ] },
    // Back along the passage to the drakes beside the hole in the middle of the pit.
    s8: { map: "sacrifice", x: 52.2, y: 46.8, via: [
      { x: 76.1, y: 44.0 }, { x: 76.0, y: 51.0 }, { x: 76.0, y: 56.8 }, { x: 76.1, y: 60.0 }, { x: 75.6, y: 63.2 },
      { x: 72.5, y: 63.8 }, { x: 69.0, y: 62.0 }, { x: 65.5, y: 59.6 }, { x: 62.0, y: 57.3 }, { x: 58.8, y: 55.2 },
      { x: 55.6, y: 50.3 }
    ] },
    // Down the south hall to Hazzas and Morphaz.
    s9: { map: "sacrifice", x: 48.9, y: 89.0, via: [
      { x: 51.0, y: 52.0 }, { x: 50.2, y: 58.0 }, { x: 50.1, y: 65.0 }, { x: 50.1, y: 72.0 }, { x: 50.1, y: 79.0 },
      { x: 49.6, y: 84.0 }
    ] },
    // Back up the south hall, out by the south-west passage and round into the Sanctum of the Fallen God.
    s10: { map: "sacrifice", x: 23.9, y: 45.7, via: [
      { x: 49.6, y: 84.0 }, { x: 50.1, y: 79.0 }, { x: 50.1, y: 72.0 }, { x: 50.1, y: 65.0 }, { x: 49.0, y: 58.5 },
      { x: 44.5, y: 55.0 }, { x: 40.2, y: 53.4 }, { x: 37.5, y: 55.6 }, { x: 34.8, y: 58.1 }, { x: 32.1, y: 60.5 },
      { x: 29.4, y: 63.0 }, { x: 26.4, y: 63.3 }, { x: 24.3, y: 60.5 }, { x: 24.0, y: 56.0 }, { x: 23.9, y: 51.0 }
    ] },
    // East from Hazzas and Morphaz's room into the Chamber of the Dreamer.
    s11: { map: "sacrifice", x: 68.8, y: 87.0, via: [
      { x: 53.0, y: 88.3 }, { x: 57.0, y: 87.8 }, { x: 61.0, y: 87.6 }, { x: 65.0, y: 87.3 }
    ] },
  },
  links: [
    // The east spiral stair, up to the ring.
    { map: "refuse", to: "ring", x: 55.9, y: 17.6, label: "On to The Upper Ring", via: [{ x: 51.2, y: 17.4 }] },
    { map: "ring", to: "refuse", x: 64.5, y: 19.6, label: "Back to The Pit of Refuse" },
    // The jump off Hukku's platform into the Pit of Sacrifice.
    { map: "ring", to: "sacrifice", x: 54.0, y: 41.4, label: "On to The Pit of Sacrifice" },
    // At the pit's top-left corner, so the button's label ends before the s7 marker on the east side.
    { map: "sacrifice", to: "ring", x: 46.5, y: 40.2, label: "Back to The Upper Ring" },
  ],
  pois: [
    { map: "refuse", x: 50.2, y: 58.0, label: "Statue 1" },
    { map: "refuse", x: 50.5, y: 37.1, label: "Altar, statue 2" },
    { map: "refuse", x: 41.5, y: 52.7, label: "Statue 3" },
    { map: "refuse", x: 59.2, y: 52.7, label: "Statue 4" },
    { map: "refuse", x: 41.5, y: 42.3, label: "Statue 5" },
    { map: "refuse", x: 59.2, y: 42.2, label: "Statue 6" },
    { map: "ring", x: 42.4, y: 34.1, label: "Mijan" },
    { map: "ring", x: 35.1, y: 47.1, label: "Zul'Lor" },
    { map: "ring", x: 42.7, y: 60.1, label: "Zolo" },
    { map: "ring", x: 57.3, y: 60.0, label: "Gasher" },
    { map: "ring", x: 64.6, y: 46.9, label: "Loro" },
    { map: "sacrifice", x: 27.9, y: 38.9, label: "Brazier" },
    { map: "sacrifice", x: 27.9, y: 52.6, label: "Brazier" },
    { map: "sacrifice", x: 20.0, y: 52.6, label: "Brazier" },
    { map: "sacrifice", x: 20.0, y: 38.8, label: "Brazier" },
    { map: "sacrifice", x: 71.2, y: 81.8, label: "Essence Font" },
    { map: "sacrifice", x: 76, y: 56.8, label: "Barrier" },
  ],
  labels: [
    { map: "refuse", x: 50.2, y: 64.3, text: "Pit of Refuse" },
    { map: "ring", x: 50.2, y: 50.1, text: "Pit of Sacrifice" },
  ],
};

export default maps;
