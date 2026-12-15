import type { DungeonPhotos } from "@/lib/visuals";

/**
 * Screenshots for Krol'dok Stronghold. The dungeon is new in WoW: Forever (2026), so every picture here is
 * a Forever screenshot from the Warcraft Tavern and Method.gg guides.
 *
 * The step pictures are in-combat screenshots with the full game interface. They were cropped to the middle
 * of the screen to drop the action bars, quest tracker, minimap and the guide's own blanked-out chat boxes;
 * nothing else was changed. The comment above each entry names the original file.
 */
const photos: DungeonPhotos = {
  entrance: [
    // Warcraft Tavern guide by Luxrah, uploaded October 2026:
    // https://www.warcrafttavern.com/wp-content/uploads/2026/10/wow-forever-kroldok-stronghold-entrance-cave.webp
    {
      src: "/visuals/kroldok-stronghold/entrance-cave.webp",
      width: 1200,
      height: 675,
      alt: "A small cave mouth between grey boulders at the foot of a sandy cliff, with pine trees and a dirt path leading to it.",
      caption: "The hidden cave west of the fortress gates. The portal is inside.",
      marks: [{ x: 47, y: 64, label: "Cave" }],
      credit: {
        by: "Warcraft Tavern (Luxrah)",
        url: "https://www.warcrafttavern.com/forever/guides/kroldok-stronghold/",
      },
    },
    // Method.gg WoW: Forever guide ("Krol'dok Stronghold Dungeon Entrance"):
    // https://www.method.gg/images/uploads/guides/article-image71.jpg
    {
      src: "/visuals/kroldok-stronghold/entrance-portal.webp",
      width: 1200,
      height: 675,
      alt: "The same cave at night, seen up close: a blue swirling instance portal inside a low opening framed by dark boulders.",
      caption: "Walk into the blue portal just inside the cave mouth.",
      marks: [{ x: 48, y: 57, label: "Portal" }],
      credit: { by: "Method.gg", url: "https://www.method.gg/wow-forever/dungeons/kroldok-stronghold" },
    },
  ],
  steps: {
    // Warcraft Tavern, uploaded December 2026 and shown in both the dungeon guide and the quest guide; cropped:
    // https://www.warcrafttavern.com/wp-content/uploads/2026/12/wow-forever-kroldok-stronghold-quests-tunk-moulding.jpg
    s7: [
      {
        src: "/visuals/kroldok-stronghold/s7-tunk-forge.webp",
        width: 1075,
        height: 778,
        alt: "A dark ogre camp with a forge of glowing coals on the right. A loot window over the dead blacksmith shows the Krol'dok Moulding.",
        caption: "Tunk's small forge glows on the right. Loot the Krol'dok Moulding from him.",
        marks: [{ x: 85, y: 47, label: "Forge" }],
        credit: {
          by: "Warcraft Tavern",
          url: "https://www.warcrafttavern.com/forever/guides/kroldok-stronghold-quests/",
        },
      },
    ],
    // Warcraft Tavern, uploaded December 2026 and shown in both the dungeon guide and the quest guide; cropped:
    // https://www.warcrafttavern.com/wp-content/uploads/2026/12/wow-forever-kroldok-stronghold-quests-tome-of-twilight.jpg
    s9: [
      {
        src: "/visuals/kroldok-stronghold/s9-summoning-circle.webp",
        width: 1075,
        height: 767,
        alt: "A huge glowing purple rune circle on the ground, with a Twilight shrine and purple braziers behind it. A loot window shows the Tome of Twilight.",
        caption: "Nar'gurk's glowing purple summoning circle at the summit. He drops the Tome of Twilight.",
        credit: {
          by: "Warcraft Tavern",
          url: "https://www.warcrafttavern.com/forever/guides/kroldok-stronghold-quests/",
        },
      },
    ],
    // Warcraft Tavern guide by Luxrah, uploaded October 2026; cropped:
    // https://www.warcrafttavern.com/wp-content/uploads/2026/10/wow-forever-kroldok-stronghold-bossman-toof.jpg
    s11: [
      {
        src: "/visuals/kroldok-stronghold/s11-bridge.webp",
        width: 1056,
        height: 767,
        alt: "A dark wooden bridge seen from one end. At the far end, Bossman Toof stands between two ogre shamans.",
        caption: "Bossman Toof and his two Shamans wait where the bridges end.",
        marks: [{ x: 44, y: 22, label: "Toof" }],
        credit: {
          by: "Warcraft Tavern (Luxrah)",
          url: "https://www.warcrafttavern.com/forever/guides/kroldok-stronghold/",
        },
      },
    ],
    // Warcraft Tavern guide by Luxrah, uploaded October 2026; cropped:
    // https://www.warcrafttavern.com/wp-content/uploads/2026/10/wow-forever-kroldok-stronghold-overlord-mugg.jpg
    s13: [
      {
        src: "/visuals/kroldok-stronghold/s13-mugg-hall.webp",
        width: 1075,
        height: 778,
        alt: "A long hall inside a big ogre house. At the back, on a raised floor, Overlord Mugg stands between two ogre guards.",
        caption: "Mugg's house: he waits at the back with two Krol'dok Centurions.",
        marks: [{ x: 44, y: 20, label: "Mugg" }],
        credit: {
          by: "Warcraft Tavern (Luxrah)",
          url: "https://www.warcrafttavern.com/forever/guides/kroldok-stronghold/",
        },
      },
    ],
  },
};

export default photos;
