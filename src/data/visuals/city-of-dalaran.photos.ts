import type { DungeonPhotos } from "@/lib/visuals";

/**
 * Screenshots for City of Dalaran. The dungeon is new in WoW: Forever (2026), so every picture here is a
 * WoW: Forever screenshot: one from the Method.gg guide by Jurdi, the rest from the Warcraft Tavern guides
 * by Val Hull (uploaded October 2026). The comment above each entry names the exact file.
 */
const photos: DungeonPhotos = {
  entrance: [
    // https://www.warcrafttavern.com/wp-content/uploads/2026/10/wow-forever-city-of-dalaran-dungeon-entrance-location.jpg
    {
      src: "/visuals/city-of-dalaran/entrance-gate.webp",
      width: 1400,
      height: 788,
      alt: "A round, barred sewer gate set into Dalaran's pale outer wall above a pond, with a ghostly mage standing below it and a meeting stone on the left.",
      caption: "The sewer gate in Dalaran's outer wall. The Image of Archmage Modera stands below it.",
      marks: [
        { x: 55, y: 33, label: "Gate" },
        { x: 53, y: 50, label: "Modera" },
      ],
      credit: { by: "Warcraft Tavern (Val Hull)", url: "https://www.warcrafttavern.com/forever/guides/city-of-dalaran/" },
    },
    // Method.gg screenshot dated 2026-10-10 in its file name:
    // https://www.method.gg/images/uploads/guides/1010199-screenshot-2026-10-10-143741-1.jpg
    {
      src: "/visuals/city-of-dalaran/entrance-gate-open.webp",
      width: 900,
      height: 505,
      alt: "Seen from the water: the sewer gate standing open at the foot of Dalaran's wall, below a violet banner, with players going in.",
      caption: "From the water: once someone uses the Sewer Key, the gate swings open.",
      marks: [{ x: 51, y: 60, label: "Gate" }],
      credit: { by: "Method.gg (Jurdi)", url: "https://www.method.gg/wow-forever/dungeons/city-of-dalaran" },
    },
  ],
  steps: {
    // https://www.warcrafttavern.com/wp-content/uploads/2026/10/wow-forever-city-of-dalaran-dungeon-locked-door.jpg
    s2: [
      {
        src: "/visuals/city-of-dalaran/s2-locked-door.webp",
        width: 1400,
        height: 788,
        alt: "A sloping cobbled path in the sewers climbing to a round, barred door.",
        caption: "The left-hand path ends at this locked door. Go right instead, to the pipes.",
        marks: [{ x: 52, y: 28, label: "Locked door" }],
        credit: { by: "Warcraft Tavern (Val Hull)", url: "https://www.warcrafttavern.com/forever/guides/city-of-dalaran/" },
      },
    ],
    // https://www.warcrafttavern.com/wp-content/uploads/2026/10/wow-forever-city-of-dalaran-dungeon-lyn-the-ignored-arena.jpg
    s4: [
      {
        src: "/visuals/city-of-dalaran/s4-summoning-circle.webp",
        width: 1400,
        height: 788,
        alt: "A dim sewer room with wooden walkways over water and market awnings; a glowing pink circle is drawn on the boards in the middle.",
        caption: "Lyn's room off the side passage. Use the pink circle while carrying the Tome of Dalaran.",
        marks: [{ x: 51, y: 62, label: "Circle" }],
        credit: { by: "Warcraft Tavern (Val Hull)", url: "https://www.warcrafttavern.com/forever/guides/city-of-dalaran/" },
      },
    ],
    s8: [
      // https://www.warcrafttavern.com/wp-content/uploads/2026/10/wow-forever-city-of-dalaran-dungeon-fel-ancient.jpg
      // (the quest guide uses the same picture as wow-forever-city-of-dalaran-quests-magus-fansy-goodbringer.jpg)
      {
        src: "/visuals/city-of-dalaran/s8-magus-fansy.webp",
        width: 1400,
        height: 788,
        alt: "A street passage between two buildings leading into a square under a shimmering purple dome; a robed mage stands at its edge, a huge fel tree beyond.",
        caption: "Talk to Magus Fansy Goodbringer at the east entrance to drop the shield.",
        marks: [{ x: 50, y: 29, label: "Magus" }],
        credit: { by: "Warcraft Tavern (Val Hull)", url: "https://www.warcrafttavern.com/forever/guides/city-of-dalaran/" },
      },
      // https://www.warcrafttavern.com/wp-content/uploads/2026/10/wow-forever-city-of-dalaran-quests-fel-plant.jpg
      {
        src: "/visuals/city-of-dalaran/s8-fel-blossom.webp",
        width: 1400,
        height: 788,
        alt: "A grassy planter between pillars in Runeweaver Square, with benches, fel-green cracks in the ground and a small green bulb plant in the middle.",
        caption: "Alliance: click a green bulb plant in the square for the Fel Infused Blossom.",
        marks: [{ x: 51, y: 38, label: "Blossom" }],
        credit: { by: "Warcraft Tavern (Val Hull)", url: "https://www.warcrafttavern.com/forever/guides/city-of-dalaran-quests/" },
      },
    ],
    // https://www.warcrafttavern.com/wp-content/uploads/2026/10/wow-forever-city-of-dalaran-quests-founding-of-dalaran-near.jpg
    // (the small red arrow pointing at the book is drawn by the guide)
    s11: [
      {
        src: "/visuals/city-of-dalaran/s11-founding-book.webp",
        width: 1400,
        height: 788,
        alt: "Tall bookshelves behind a round reading platform in a library; one book sticks out of the shelf, pointed out by a small red arrow.",
        caption: "Horde: at the far end of the Atrium, click the one book sticking out.",
        marks: [{ x: 52, y: 26, label: "Book" }],
        credit: { by: "Warcraft Tavern (Val Hull)", url: "https://www.warcrafttavern.com/forever/guides/city-of-dalaran-quests/" },
      },
    ],
    s12: [
      // https://www.warcrafttavern.com/wp-content/uploads/2026/10/wow-forever-city-of-dalaran-dungeon-archmage-modera-stairs.jpg
      {
        src: "/visuals/city-of-dalaran/s12-modera-steps.webp",
        width: 1400,
        height: 788,
        alt: "A wide staircase up to the Violet Citadel's doors; Archmage Modera stands on the steps saying she will grant temporary passage.",
        caption: "Archmage Modera waits on the Violet Citadel steps. Talk to her.",
        marks: [{ x: 44, y: 37, label: "Modera" }],
        credit: { by: "Warcraft Tavern (Val Hull)", url: "https://www.warcrafttavern.com/forever/guides/city-of-dalaran/" },
      },
      // https://www.warcrafttavern.com/wp-content/uploads/2026/10/wow-forever-city-of-dalaran-dungeon-archmage-modera-portal.jpg
      {
        src: "/visuals/city-of-dalaran/s12-portal.webp",
        width: 1400,
        height: 788,
        alt: "Inside the dark citadel, a sparkling blue portal hangs in a doorway while Modera and the group stand in front of it.",
        caption: "Inside, she opens this portal to the Violet Chamber. Drink first, then step in.",
        marks: [{ x: 55, y: 25, label: "Portal" }],
        credit: { by: "Warcraft Tavern (Val Hull)", url: "https://www.warcrafttavern.com/forever/guides/city-of-dalaran/" },
      },
    ],
  },
};

export default photos;
