import type { DungeonPhotos } from "@/lib/visuals";

/**
 * Screenshots for The Drowned City. The dungeon is new in WoW: Forever (2026), so every picture here is a
 * WoW: Forever screenshot: one from the Method.gg guide by Jurdi, the rest from the Warcraft Tavern guides
 * by Val Hull (uploaded October and November 2026). The comment above each entry names the exact file.
 */
const photos: DungeonPhotos = {
  entrance: [
    // https://www.warcrafttavern.com/wp-content/uploads/2026/10/wow-forever-the-drowned-city-entrance.webp
    // (a clear view without the underwater haze; same rocks, shells and tablet as the Method.gg shot below)
    {
      src: "/visuals/drowned-city/entrance-cave.webp",
      width: 1200,
      height: 675,
      alt: "A ring of rocks on the sea floor around a dark cave mouth glittering blue inside, with a large carved stone tablet standing beside it and pink clam shells in front.",
      caption: "On the sea floor, swim into this cave next to the big carved tablet.",
      marks: [
        { x: 45, y: 50, label: "Cave" },
        { x: 78, y: 68, label: "Tablet" },
      ],
      credit: { by: "Warcraft Tavern (Val Hull)", url: "https://www.warcrafttavern.com/forever/guides/the-drowned-city/" },
    },
    // https://www.method.gg/images/uploads/guides/article-image81.jpg
    {
      src: "/visuals/drowned-city/entrance-underwater.webp",
      width: 1200,
      height: 675,
      alt: "The murky sea floor among tall kelp: a standing stone with a glowing blue rune on the left, and the rocky cave mouth with the tablet behind it.",
      caption: "The same spot as you dive: meeting stone on the left, cave behind.",
      marks: [
        { x: 26, y: 58, label: "Meeting stone" },
        { x: 46, y: 48, label: "Cave" },
      ],
      credit: { by: "Method.gg (Jurdi)", url: "https://www.method.gg/wow-forever/dungeons/the-drowned-city" },
    },
  ],
  steps: {
    // https://www.warcrafttavern.com/wp-content/uploads/2026/11/wow-forever-drowned-city-quests-first-tablet.jpg
    s4: [
      {
        src: "/visuals/drowned-city/s4-first-tablet.webp",
        width: 1400,
        height: 788,
        alt: "The base of a giant golden troll skull statue, with a carved stone tablet set into its pedestal and the tablet's loot window open.",
        caption: "The first tablet sits at the foot of the giant troll skull statue.",
        marks: [{ x: 49, y: 39, label: "Tablet" }],
        credit: { by: "Warcraft Tavern (Val Hull)", url: "https://www.warcrafttavern.com/forever/guides/the-drowned-city/" },
      },
    ],
    s8: [
      // https://www.warcrafttavern.com/wp-content/uploads/2026/10/wow-forever-drowned-city-naga-boss-pearl-tablet.jpg
      {
        src: "/visuals/drowned-city/s8-pearl.webp",
        width: 1400,
        height: 788,
        alt: "A sunny stone plaza full of naga; at the far end Var'Taka fights next to a white glowing pearl on a pedestal under a beam of light.",
        caption: "Behind Var'Taka, the Glowing Pearl rests on a pedestal. Click it after the fight.",
        marks: [{ x: 65, y: 17.5, label: "Pearl" }],
        credit: { by: "Warcraft Tavern (Val Hull)", url: "https://www.warcrafttavern.com/forever/guides/the-drowned-city/" },
      },
      // https://www.warcrafttavern.com/wp-content/uploads/2026/11/wow-forever-drowned-city-quests-second-tablet.jpg
      {
        src: "/visuals/drowned-city/s8-second-tablet.webp",
        width: 1400,
        height: 788,
        alt: "A large carved tablet leaning against a pillar, with a big clam shell in front and a small snake statue beside it.",
        caption: "Behind Var'Taka, the second tablet leans against a pillar beside a snake statue.",
        marks: [{ x: 56, y: 40, label: "Tablet" }],
        credit: { by: "Warcraft Tavern (Val Hull)", url: "https://www.warcrafttavern.com/forever/guides/the-drowned-city-quests/" },
      },
      // https://www.warcrafttavern.com/wp-content/uploads/2026/10/wow-forever-drowned-city-naga-jumping-down-spot.jpg
      {
        src: "/visuals/drowned-city/s8-jump-down.webp",
        width: 1400,
        height: 788,
        alt: "A gap between two huge pillars at the edge of the naga platform, where a party member is dropping down to the area below.",
        caption: "Shortcut: to the right of Var'Taka's spot, jump down here to the central pool.",
        marks: [{ x: 59, y: 33, label: "Jump" }],
        credit: { by: "Warcraft Tavern (Val Hull)", url: "https://www.warcrafttavern.com/forever/guides/the-drowned-city/" },
      },
    ],
    s11: [
      // https://www.warcrafttavern.com/wp-content/uploads/2026/10/wow-forever-drowned-city-captain-dreadrise.jpg
      {
        src: "/visuals/drowned-city/s11-pearl.webp",
        width: 1400,
        height: 788,
        alt: "A misty cobbled beach under the hull of a beached ship; Captain Dreadrise fights next to a small white pearl and a purple crystal.",
        caption: "Dreadrise's Glowing Pearl sits under the ship's hull. Don't hit the purple crystal beside it.",
        marks: [{ x: 44.7, y: 25.7, label: "Pearl" }],
        credit: { by: "Warcraft Tavern (Val Hull)", url: "https://www.warcrafttavern.com/forever/guides/the-drowned-city/" },
      },
      // https://www.warcrafttavern.com/wp-content/uploads/2026/11/wow-forever-drowned-city-quests-third-tablet.jpg
      {
        src: "/visuals/drowned-city/s11-third-tablet.webp",
        width: 1400,
        height: 788,
        alt: "A huge stone snake head with its jaws open against a wall, a carved tablet standing inside its mouth.",
        caption: "The third tablet sits inside the stone snake's open mouth, across from the ship.",
        marks: [{ x: 49.5, y: 38, label: "Tablet" }],
        credit: { by: "Warcraft Tavern (Val Hull)", url: "https://www.warcrafttavern.com/forever/guides/the-drowned-city/" },
      },
    ],
    // https://www.warcrafttavern.com/wp-content/uploads/2026/10/wow-forever-drowned-city-closed-barrier.jpg
    s12: [
      {
        src: "/visuals/drowned-city/s12-barrier.webp",
        width: 1400,
        height: 788,
        alt: "A wall of glowing blue water blocking a passage at the top of a short flight of stone steps.",
        caption: "The blue barrier at the western passage. Still up? A pearl was missed.",
        marks: [{ x: 53, y: 22, label: "Barrier" }],
        credit: { by: "Warcraft Tavern (Val Hull)", url: "https://www.warcrafttavern.com/forever/guides/the-drowned-city/" },
      },
    ],
    // https://www.warcrafttavern.com/wp-content/uploads/2026/11/wow-forever-drowned-city-quests-fourth-tablet.jpg
    s14: [
      {
        src: "/visuals/drowned-city/s14-fourth-tablet.webp",
        width: 1400,
        height: 788,
        alt: "A carved tablet set between two stone pillars in a shrine, with the defeated serpent lying in the foreground.",
        caption: "The fourth tablet stands in the shrine right behind Min'loth.",
        marks: [{ x: 46, y: 16, label: "Tablet" }],
        credit: { by: "Warcraft Tavern (Val Hull)", url: "https://www.warcrafttavern.com/forever/guides/the-drowned-city-quests/" },
      },
    ],
  },
};

export default photos;
