import type { DungeonPhotos } from "@/lib/visuals";

/**
 * Screenshots for Hall of Thanes. The dungeon is new in WoW: Forever (2026), so every picture here is a
 * WoW: Forever screenshot. All of them come from the Warcraft Tavern guides by Val Hull (uploaded
 * September 2026); the comment above each entry names the exact file.
 */
const photos: DungeonPhotos = {
  entrance: [
    // https://www.warcrafttavern.com/wp-content/uploads/2026/09/wow-forever-hall-of-thanes-location-corridor.jpg
    {
      src: "/visuals/hall-of-thanes/entrance-passage.webp",
      width: 1400,
      height: 788,
      alt: "A stone archway full of cobwebs at the side of the High Seat in Ironforge, with players gathered in front of it.",
      caption: "Inside the High Seat, turn left: this cobweb-covered arch leads down to Old Ironforge.",
      marks: [{ x: 46, y: 31, label: "Passage" }],
      credit: { by: "Warcraft Tavern (Val Hull)", url: "https://www.warcrafttavern.com/forever/guides/hall-of-thanes/" },
    },
    // https://www.warcrafttavern.com/wp-content/uploads/2026/09/wow-forever-hall-of-thanes-location-bridge.jpg
    {
      src: "/visuals/hall-of-thanes/entrance-portal.webp",
      width: 1400,
      height: 788,
      alt: "A narrow stone bridge over glowing lava leading to a dwarven doorway with a blue portal, and a white meeting stone beside it.",
      caption: "Cross the bridge over the lava to the blue portal next to the meeting stone.",
      marks: [{ x: 50, y: 27, label: "Portal" }],
      credit: { by: "Warcraft Tavern (Val Hull)", url: "https://www.warcrafttavern.com/forever/guides/hall-of-thanes/" },
    },
  ],
  steps: {
    s1: [
      // https://www.warcrafttavern.com/wp-content/uploads/2026/09/wow-forever-hall-of-thanes-location-thom-filch.jpg
      {
        src: "/visuals/hall-of-thanes/s1-thom-filch.webp",
        width: 1400,
        height: 788,
        alt: "Top-down view of a dark stone walkway where a dwarf with a yellow exclamation mark stands among players; his quest window is open.",
        caption: "Thom Filch waits by the bridge, just before the portal. He gives Important Heirlooms.",
        marks: [{ x: 50, y: 44, label: "Thom Filch" }],
        credit: { by: "Warcraft Tavern (Val Hull)", url: "https://www.warcrafttavern.com/forever/guides/hall-of-thanes-quests/" },
      },
      // https://www.warcrafttavern.com/wp-content/uploads/2026/09/wow-forever-hall-of-thanes-location-afadra-dunwall.jpg
      {
        src: "/visuals/hall-of-thanes/s1-afadra-dunwall.webp",
        width: 1400,
        height: 788,
        alt: "A blue-lit library room with bookshelves and two giant open books, where a red-haired dwarf with a yellow exclamation mark stands.",
        caption: "Afadra Dunwall stands in this library room up the stairs. She gives The Restless Dead.",
        marks: [{ x: 53, y: 45, label: "Afadra" }],
        credit: { by: "Warcraft Tavern (Val Hull)", url: "https://www.warcrafttavern.com/forever/guides/hall-of-thanes-quests/" },
      },
    ],
    // https://www.warcrafttavern.com/wp-content/uploads/2026/09/wow-forever-hall-of-thanes-location-ghostly-attendant.jpg
    s3: [
      {
        src: "/visuals/hall-of-thanes/s3-ghostly-attendant.webp",
        width: 1400,
        height: 788,
        alt: "A dark tomb chamber with candles on a ledge; a pale ghostly dwarf woman with a yellow exclamation mark stands next to a player.",
        caption: "The friendly ghost with the yellow \"!\" is the Ghostly Attendant. Don't attack her.",
        marks: [{ x: 46, y: 52, label: "Attendant" }],
        credit: { by: "Warcraft Tavern (Val Hull)", url: "https://www.warcrafttavern.com/forever/guides/hall-of-thanes-quests/" },
      },
    ],
    // https://www.warcrafttavern.com/wp-content/uploads/2026/09/wow-forever-hall-of-thanes-dungeon-guide-anvilmars-rest.jpg
    s4: [
      {
        src: "/visuals/hall-of-thanes/s4-tomb.webp",
        width: 1400,
        height: 788,
        alt: "A huge gold-trimmed stone tomb on a low platform in the middle of a dark hall, with ghosts in the background.",
        caption: "Anvilmar's Rest: the hall with the giant tomb. Faldrim walks circles around it.",
        credit: { by: "Warcraft Tavern (Val Hull)", url: "https://www.warcrafttavern.com/forever/guides/hall-of-thanes/" },
      },
    ],
    // https://www.warcrafttavern.com/wp-content/uploads/2026/09/wow-forever-hall-of-thanes-dungeon-guide-heirlooms.jpg
    s5: [
      {
        src: "/visuals/hall-of-thanes/s5-heirloom-ledge.webp",
        width: 1400,
        height: 788,
        alt: "A long stone ledge along a corridor wall lined with lit candles, with a small dark dwarf statue standing among them.",
        caption: "Heirlooms sit on candle-lit ledges like this one. Click them to loot.",
        marks: [{ x: 36.5, y: 41, label: "Heirloom" }],
        credit: { by: "Warcraft Tavern (Val Hull)", url: "https://www.warcrafttavern.com/forever/guides/hall-of-thanes-quests/" },
      },
    ],
    // https://www.warcrafttavern.com/wp-content/uploads/2026/09/wow-forever-hall-of-thanes-dungeon-guide-seaforium.jpg
    s7: [
      {
        src: "/visuals/hall-of-thanes/s7-kegs.webp",
        width: 1400,
        height: 788,
        alt: "A dark cave tunnel opening into a lit hall; a pack of Dark Iron dwarves stands ahead, with a small keg on a rock to each side.",
        caption: "Two powder kegs flank this pack. Shoot both at once before you pull.",
        marks: [
          { x: 38, y: 22.5, label: "Keg" },
          { x: 65.5, y: 25, label: "Keg" },
        ],
        credit: { by: "Warcraft Tavern (Val Hull)", url: "https://www.warcrafttavern.com/forever/guides/hall-of-thanes/" },
      },
    ],
    // https://www.warcrafttavern.com/wp-content/uploads/2026/09/wow-forever-hall-of-thanes-location-treaty-of-udnerstanding.jpg
    s9: [
      {
        src: "/visuals/hall-of-thanes/s9-treaty-vault.webp",
        width: 1400,
        height: 788,
        alt: "Inside a small stone vault, a grey stone tablet with a yellow exclamation mark stands against the back wall; the tablet's quest window is open.",
        caption: "Behind one vault door: the Treaty of Understanding tablet. Everyone clicks it.",
        marks: [{ x: 50, y: 40, label: "Tablet" }],
        credit: { by: "Warcraft Tavern (Val Hull)", url: "https://www.warcrafttavern.com/forever/guides/hall-of-thanes-quests/" },
      },
    ],
  },
};

export default photos;
